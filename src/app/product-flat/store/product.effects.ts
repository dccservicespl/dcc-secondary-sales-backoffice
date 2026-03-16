import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { fromRootActions } from "@ojb/shared";
import { Loading } from "notiflix";
import { MessageService } from "primeng/api";
import {
  EMPTY,
  catchError,
  map,
  mergeMap,
  switchMap,
  tap,
  withLatestFrom,
} from "rxjs";
import { fromProductActions } from "./product.actions";
import {
  selectAppliedFilters,
  selectCurrentProduct,
  selectProductPaginted,
} from "./product.selectors";
import { ProductService } from "./product.service";
import { IFilters, IMediaPayload } from "./product.state";
import { Router } from "@angular/router";

@Injectable()
export class ProductEffects {
  constructor(
    private actions$: Actions,
    private store: Store,
    private productService: ProductService,
    private messageService: MessageService,
    private router: Router
  ) {}

  fetch = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.fetch),
      withLatestFrom(this.store.select(selectProductPaginted)),
      map(([action, productPaginated]) => {
        const { data, ...rest } = productPaginated;
        const payload: IFilters = {
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
          productName: action.payload.productName || rest.filters.productName,
          divisionId: action.payload.divisionId || rest.filters.divisionId,
          productCode: action.payload.productCode || rest.filters.productCode,
        };
        console.log(payload);

        return payload;
      }),
      switchMap((payload) =>
        this.productService.fetchProducts(this.buildPayload(payload)).pipe(
          map((res: any) => {
            return fromProductActions.fetchSuccess({
              page: Number(payload.page),
              size: Number(payload.size),
              filters: {
                ...payload,
              },
              data: res.data,
              recordCount: res.recordCount,
            });
          }),
          catchError((err) => {
            this.messageService.clear();
            this.messageService.add({
              key: "root-msg-box",
              detail: err.error.message,
              severity: "error",
            });
            return EMPTY;
          })
        )
      )
    )
  );

  private buildPayload(payload: IFilters) {
    return {
      ...payload,
      divisionId: payload.divisionId?.id,
    };
  }

  fetchCurrentProduct = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.fetchCurrentProduct),
      tap(() => Loading.pulse()),
      switchMap((action) =>
        this.productService.fetchById(Number(action.id)).pipe(
          map((res) =>{
            // fromProductActions.fetchCurrentProductSuccess({
            //   data: res.data,      
            // }) 
            Loading.remove(); 
            return fromProductActions.fetchCurrentProductSuccess({
              data: res.data,      
            });
      
           }
            
          ),
          catchError((err) => {
            Loading.remove();
            this.messageService.clear();
            this.messageService.add({
              key: "root-msg-box",
              detail: err.error.message,
              severity: "error",
            });
            return EMPTY;
          })
        )
      )
    )
  );

  clearFilters = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.clearFilters),
      map((_) =>
        fromProductActions.fetch({
          payload: { page: 1, size: 10 },
        })
      )
    )
  );

  export = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.exportProduct),
      tap(() => Loading.pulse()),
      switchMap((action) =>
        this.productService.export(action.division?.id || 0).pipe(
          map((res: any) => {
            const blob = new Blob([res], {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });
            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            const date = new Date();
            link.download = "Products_" + date.toLocaleDateString("en-IN");
            link.click();
            Loading.remove();
            return fromProductActions.ProductExported();
          })
        )
      ),
      catchError((err) => {
        Loading.remove();
        console.log("Err: err", err);

        this.messageService.clear();
        this.messageService.add({
          severity: "error",
          detail: err.error.message,
          key: "root-msg-box",
        });
        return EMPTY;
      })
    )
  );

  uploadTarget = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.upload),
      tap(() => Loading.pulse()),
      switchMap((payload) =>
        this.productService.upload(payload.file).pipe(
          map((res: any) => {
            Loading.remove();
            this.messageService.clear();
            this.messageService.add({
              key: "root-msg-box",
              severity: "success",
              detail: res.message,
              life: 5000,
            });
            this.store.dispatch(
              fromProductActions.fetch({ payload: { page: 1, size: 10 } })
            );
            return fromProductActions.uploadSuccess();
          })
        )
      ),
      catchError((err) => {
        Loading.remove();
        this.messageService.clear();
        this.messageService.add({
          severity: "error",
          detail: err.error.message,
          key: "root-msg-box",
        });
        setTimeout(() => window.location.reload(), 500);
        return EMPTY;
      })
    )
  );

  updateStatus = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.toggleState),
      withLatestFrom(this.store.select(selectAppliedFilters)),
      switchMap(([action, filters]) =>
        this.productService.updateStatus(action.payload).pipe(
          map((res) => fromProductActions.fetch({ payload: filters })),
          catchError((err) => {
            console.log(err);
            this.messageService.clear();
            this.messageService.add({
              key: "root-msg-box",
              detail: err.error.message,
              severity: "error",
              sticky: true,
            });
            this.store.dispatch(fromProductActions.fetch({ payload: filters }));
            return EMPTY;
          })
        )
      )
    )
  );

  save = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.save),
      tap((_) => Loading.pulse()),
      withLatestFrom(this.store.select(selectCurrentProduct)),
      switchMap(([action, product]) =>
        this.productService
          .uploadMedia(
            this.buildMediaPayload(
              product.id,
              "images",
              action.payload.media.images || []
            )
          )
          .pipe(
            mergeMap((_) =>
              this.productService.uploadMedia(
                this.buildMediaPayload(
                  product.id,
                  "docs",
                  action.payload.media.docs || []
                )
              )
            ),
            mergeMap((_) =>
              this.productService.uploadVideos({
                transactionId: product.id,
                tabName: "videos",
                links: action.payload.media.videos,
              })
            ),
            map((res) => {
              Loading.remove();
              this.messageService.clear();
              this.messageService.add({
                severity: "success",
                detail: "Media Files Uploaded Successfully",
                key: "root-msg-box",
              });
              setTimeout(() => window.location.reload(), 400);
              return fromProductActions.uploadMediaSucess();
            }),
            catchError((err) => {
              Loading.remove();
              this.messageService.clear();
              this.messageService.add({
                key: "root-msg-box",
                detail: err.error.message,
                severity: "error",
              });
              return EMPTY;
            })
          )
      )
    )
  );

  buildMediaPayload(id: number, tabName: string, payload: any): IMediaPayload {
    return {
      transactionId: id,
      tabName,
      files: payload,
    };
  }
  downloadProduct = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.download),
      tap((_) => Loading.pulse()),
      map((action: any) => {
        const link = document.createElement("a");
        link.href = action.link;
        const date = new Date();
        link.download = "Products_" + date.toLocaleDateString("en-IN");
        link.click();
        Loading.remove();
        return fromRootActions.emptyAction();
      })
    )
  );

  saveProductData = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.saveProductData),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.productService
          .saveData(this.buildProdSavePayload(action.payload))
          .pipe(
            map((res) => {
              Loading.remove();
              action.successCallback();
              this.store.dispatch(
                fromProductActions.fetch({ payload: { page: 1, size: 10 } })
              );
              return fromProductActions.saveSuccess();
            }),
            catchError((err: any) => {
              Loading.remove();
              console.log(err);

              this.messageService.clear();
              this.messageService.add({
                key: "root-msg-box",
                detail: err.error.message,
                severity: "error",
              });
              return EMPTY;
            })
          )
      )
    )
  );

  buildProdSavePayload = (payload: any) => {
    return {
      isActive: true,
      productName: payload.name,
      productCode: payload.code,
      productDesc: "",
      categoryId: payload.secondaryCategory?.id,
      division: payload.division,
      productPTD: payload.ptd,
      productPTR: payload.ptr,
      productMRP: payload.mrp,
      unit: payload.unit,
      size: payload.size,
      createdBy: 1,
      createdOn: new Date(),
      updatedOn: new Date(),
      minBatchQty: payload.minBatchQty,
      packagingType: payload.packagingType,
    };
  };

  saveSubCategory = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.saveSubCategory),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.productService
          .saveSubCategory(this.buildSubcategoryPayload(action.payload))
          .pipe(
            map((res) => {
              Loading.remove();
              action.successCallback();
              return fromProductActions.saveSuccess();
            }),
            catchError((err: any) => {
              Loading.remove();
              console.log(err);

              this.messageService.clear();
              this.messageService.add({
                key: "root-msg-box",
                detail: err.error.message,
                severity: "error",
              });
              return EMPTY;
            })
          )
      )
    )
  )

  buildSubcategoryPayload = (payload: any) => {
    return {
      categoryName : payload.categoryName,
      parentId: payload.primaryCategory.id,
      isActive: true,
      createdBy: 1,
      createdOn: new Date(),
      updatedOn: new Date(),
      updatedBy : 1
    };

  }
  updateProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.updateProduct),
      tap(() => Loading.pulse()),
      switchMap(action =>
        this.productService.updateProduct(action.payload).pipe(
          // tap(() => {
          //   Loading.remove();
          //   action.successCallback(); 
          // }),
          // map(() => fromProductActions.updateProductSuccess()),
            map((res) => {
                Loading.remove();
                this.messageService.clear();
                this.messageService.add({
                  key: "root-msg-box",
                  severity: "success",
                  detail: res.message,
                  life: 5000,
                });
                setTimeout(() => this.router.navigateByUrl("/products"), 200);
                return fromProductActions.updateProductSuccess();
            }),
            catchError((err: any) => {
                Loading.remove();
                console.log(err);
                this.messageService.clear();
                this.messageService.add({
                  key: "root-msg-box",
                  detail: err.error.message,
                  severity: "error",
                });
                return EMPTY;
              })
        )
      )
    )
  );

}
