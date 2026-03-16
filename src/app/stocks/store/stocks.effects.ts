import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { components, fromRootActions } from "@ojb/shared";
import * as moment from "moment";
import { Loading } from "notiflix";
import { MessageService } from "primeng/api";
import { EMPTY, catchError, map, switchMap, tap, withLatestFrom } from "rxjs";
import { environment } from "src/environments/environment";
import { fromStockActions } from "./stocks.action";
import { selectOutletStock, selectStockPaginated } from "./stocks.selectors";
import { StocksService } from "./stocks.service";
import { IFilters } from "./stocks.state";

@Injectable()
export class StockEffects {
  constructor(
    private actions$: Actions,
    private stockService: StocksService,
    private store: Store,
    private messageService: MessageService
  ) {}

  fetch = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStockActions.search),
      withLatestFrom(this.store.select(selectStockPaginated)),
      tap(() => Loading.pulse()),
      map(([action, stockPaginated]) => {
        const { data, ...rest } = stockPaginated;
        const payload: IFilters = {
          activityType: action.payload.activityType,
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
          purchaseDate: action.payload.purchaseDate
            ? action.payload.purchaseDate
            : rest.filters.purchaseDate,
          outlet: action.payload.outlet !== undefined
            ? action.payload.outlet
            : rest.filters.outlet,
          user: action.payload.user !== undefined ? action.payload.user : rest.filters.user,
          stockStatus: action.payload.stockStatus
            ? action.payload.stockStatus
            : rest.filters.stockStatus,
          rqstDate: action.payload.rqstDate !== undefined
            ? action.payload.rqstDate
            : rest.filters.rqstDate,
        };
        console.log("payload: ", payload);

        return payload;
      }),
      switchMap((payload) =>
        this.stockService.searchStocks(this.buildPayload(payload)).pipe(
          map((res) => {
            Loading.remove();
            return fromStockActions.searchSuccess({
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
            Loading.remove();
            fromRootActions.errorOccured({
              message: err.message,
              msgBoxKey: "root-msg-box",
            });
            return EMPTY;
          })
        )
      )
    )
  );

  private buildPayload(
    payload: IFilters
  ): components["schemas"]["StockSearchInputVo"] {
    let fromDate = undefined;
    let toDate = undefined;

    if (payload.rqstDate) {
      fromDate = payload.rqstDate[0];
      toDate = payload.rqstDate[1] ? payload.rqstDate[1] : fromDate;
    }
    return {
      ...payload,
      userId: payload.user?.id,
      outlet: payload.outlet?.id,
      fromDate: fromDate ? moment(fromDate).format("yy-MM-DD") : undefined,
      toDate: toDate ? moment(toDate).format("yy-MM-DD") : undefined,
    };
  }

  fetchCurrentStock = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStockActions.fetchCurrentStock),
      switchMap((action) =>
        this.stockService.fetchById(Number(action.id)).pipe(
          map((res) =>
            fromStockActions.fetchCurrentStockSuccess({
              data: res.data,
            })
          ),
          catchError((err) => {
            fromRootActions.errorOccured({
              message: err.message,
              msgBoxKey: "root-msg-box",
            });
            return EMPTY;
          })
        )
      )
    )
  );

  clearFilters = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStockActions.clearFilters),
      map((action) => fromStockActions.search({ payload: action.filters }))
    )
  );

  downloadInvoice = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStockActions.downloadInvoice),
      tap((_) => Loading.pulse()),
      map((action) => {
        const link = document.createElement("a");
        const imagename = action.stock.invoiceImageLink?.split("/").pop();
        link.href = `${environment.baseUrl}/master/showMedia?imageName=${imagename}&formType=invoice`;
        link.target = "_blank";
        link.download = imagename || "random_image";
        link.click();
        Loading.remove();
        return fromRootActions.emptyAction();
      })
    )
  );

  fetchOutletStock = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStockActions.fetchoutletStock),
      tap(() => Loading.pulse()),
      withLatestFrom(this.store.select(selectOutletStock)),
      map(([action, targetPaginated]) => {
        console.log("action ----------->>>>>>", action.payload);

        const payload = {
          outletId: action.payload?.outletId?.id,
          categoryName:
            action.payload?.categoryName?.categoryName === "All"
              ? ""
              : action.payload?.categoryName?.categoryName,
          subCategoryName:
            action.payload?.subCategoryName?.categoryName === "All"
              ? ""
              : action.payload?.subCategoryName?.categoryName,
          monthYr: action.payload?.monthYr,
        };
        console.log("payload-->> ", payload);
 
        return payload;
      }),
      switchMap((payload) =>
        this.stockService.outletStock(payload).pipe(
          map((res) => {
            Loading.remove();
            return fromStockActions.fetchOutletStockSuccess({
              data: res.data,
              recordCount: res.recordCount,
            });
          }),
          catchError((err) => {
            Loading.remove();
            fromRootActions.errorOccured({
              message: err.message,
              msgBoxKey: "root-msg-box",
            });
            return EMPTY;
          })
        )
      )
    )
  );
  exportPurchas = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStockActions.export),
      tap(() => Loading.pulse()),
      switchMap((action) =>
        this.stockService.export(action.payload).pipe(
          map((res: any) => {
            const blob = new Blob([res], {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });
            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.download =
              "purchase_record" +
              action.payload.fromDate.toString() +
              "-" +
              action.payload.toDate.toString();
            link.click();
            Loading.remove();
            return fromStockActions.purchasExportSuccess();
          })
        )
      ),
      catchError((err) => {
        Loading.remove();
        this.messageService.clear();
        this.messageService.add({
          severity: "error",
          detail: err.error?.message,
          key: "root-msg-box",
        });
        return EMPTY;
      })
    )
  );

  exportSales = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStockActions.exportSales),
      tap(() => Loading.pulse()),
      switchMap((action) =>
        this.stockService.export(action.payload).pipe(
          map((res: any) => {
            const blob = new Blob([res], {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });
            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.download =
              "sales-record_" +
              action.payload.fromDate.toString() +
              "_" +
              action.payload.toDate.toString();
            link.click();
            Loading.remove();
            return fromStockActions.exportSalesSuccess();
          })
        )
      ),
      catchError((err) => {
        Loading.remove();
        this.messageService.clear();
        this.messageService.add({
          severity: "error",
          detail: err.error?.message,
          key: "root-msg-box",
        });
        return EMPTY;
      })
    )
  );

  checkTransferredStock = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStockActions.checkStockTransferred),
      switchMap((action) =>
        this.stockService.checkStockTransferred(action.yearMonth).pipe(
          map((res) => fromStockActions.stocksTransferred({ state: res.data })),
          catchError((err) => {
            fromRootActions.errorOccured({
              message: err.message,
              msgBoxKey: "root-msg-box",
            });
            return EMPTY;
          })
        )
      )
    )
  );
  transferStocks = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStockActions.refreshStocks),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.stockService.transferStocks().pipe(
          map((res) => {
            Loading.remove();
            this.messageService.clear();
            this.messageService.add({
              key: "root-msg-box",
              severity: "success",
              detail: res.message,
            });
            return fromStockActions.stocksTransferred({ state: true });
          }),
          catchError((err) => {
            Loading.remove();
            fromRootActions.errorOccured({
              message: err.message,
              msgBoxKey: "root-msg-box",
            });
            return EMPTY;
          })
        )
      )
    )
  );
}
