import { Location } from "@angular/common";
import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { components, fromRootActions } from "@ojb/shared";
import * as moment from "moment";
import { Loading } from "notiflix";
import { MessageService } from "primeng/api";
import { EMPTY, catchError, from, map, switchMap, tap, withLatestFrom } from "rxjs";
import { StocksService } from "src/app/stocks/store/stocks.service";
import { environment } from "src/environments/environment";
import { EditService } from "./Edit.service";
import { fromEditActions } from "./edit.actions";
import { selectStockPaginated } from "./edit.selectors";
import { IFilters } from "./edit.state";

@Injectable()
export class StockEditEffects {
  constructor(
    private actions$: Actions,
    private stockService: StocksService,
    private editService: EditService,
    private store: Store,
    private messageService: MessageService,
    private location: Location
  ) {}

  fetch = createEffect(() =>
    this.actions$.pipe(
      ofType(fromEditActions.search),
      tap((_) => Loading.pulse()),
      withLatestFrom(this.store.select(selectStockPaginated)),
      map(([action, stockPaginated]) => {
        const { data, ...rest } = stockPaginated;
        const payload: IFilters = {
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
          stockStatus: action.payload.stockStatus
            ? action.payload.stockStatus
            : rest.filters.stockStatus,
          activityType: action.payload.activityType
            ? action.payload.activityType
            : rest.filters.activityType,
          userId: action.payload.userId
            ? action.payload.userId
            : rest.filters.userId,
          outlet: action.payload.outlet
            ? action.payload.outlet
            : rest.filters.outlet,
          rqstDate: action.payload.rqstDate !== undefined 
            ? action.payload.rqstDate
            : rest.filters.rqstDate,
          // listingActivityType:action.payload?.listingActivityType
          listingActivityType: action.payload.listingActivityType
            ? action.payload.listingActivityType
            : rest.filters.listingActivityType,
        };
        return payload;
      }),
      switchMap((payload) =>
        this.stockService.searchStocks(this.buildPayload(payload) as any).pipe(
          map((res) => {
            Loading.remove();
            return fromEditActions.searchSuccess({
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
            this.messageService.clear();
            this.messageService.add({
              severity: "error",
              detail: err.error.message,
              key: "root-msg-box",
              life: 3000,
            });
            return EMPTY;
          })
        )
      )
    )
  );

  private buildPayload(payload: IFilters) {
    //  let fromDate = undefined;
    //     let toDate = undefined;

    //     if (payload.rqstDate) {
    //       fromDate = payload.rqstDate[0];
    //       toDate = payload.rqstDate[1] ? payload.rqstDate[1] : fromDate;
    //     }
    // return {
    //   ...payload,
    //   fromDate:fromDate
    //     ? moment(fromDate).format("yyyy-MM-DD")
    //     : undefined,
    //   toDate: toDate
    //     ? moment(toDate).format("yyyy-MM-DD")
    //     : undefined,
    //   userId: payload.userId?.id,
    //   outlet: payload.outlet?.id,
    // };
    let fromDate = undefined;
    let toDate = undefined;

    if (payload.rqstDate) {
        if (Array.isArray(payload.rqstDate)) {
            // If rqstDate is an array, assume it's a range and extract start and end dates
            fromDate = payload.rqstDate[0];
            toDate = payload.rqstDate[1] ? payload.rqstDate[1] : fromDate;
        } else {
            // If rqstDate is a single timestamp, use it as both start and end dates
            fromDate = toDate = payload.rqstDate;
        }
    }

    return {
        ...payload,
        fromDate: fromDate ? moment(fromDate).format("YYYY-MM-DD") : undefined,
        toDate: toDate ? moment(toDate).format("YYYY-MM-DD") : undefined,
        userId: payload.userId?.id,
        outlet: payload.outlet?.id,
    };
  }

  fetchCurrentStock = createEffect(() =>
    this.actions$.pipe(
      ofType(fromEditActions.fetchCurrentStock),
      switchMap((action) =>
        this.stockService.fetchById(Number(action.id)).pipe(
          map((res) =>
            fromEditActions.fetchCurrentStockSuccess({
              data: res.data,
            })
          ),
          catchError((err) => {
            this.messageService.clear();
            this.messageService.add({
              severity: "error",
              detail: err.error.message,
              key: "root-msg-box",
              life: 3000,
            });
            return EMPTY;
          })
        )
      )
    )
  );

  clearFilters = createEffect(() =>
    this.actions$.pipe(
      ofType(fromEditActions.clearFilters),
      map((action) => fromEditActions.search({ payload: action.filters }))
    )
  );

  downloadInvoice = createEffect(() =>
    this.actions$.pipe(
      ofType(fromEditActions.downloadInvoice),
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

  updateStockApprovalStatus = createEffect(() =>
    this.actions$.pipe(
      ofType(fromEditActions.updateStockStatus),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.editService
          .updateApprovalStatus(this.buildApprovalPayload(action.payload))
          .pipe(
            map((res) => {
              if(res.status === 406){
                this.messageService.add({
                  key: "root-msg-box",
                  detail: action.payload.remarks,
                  sticky: true,
                  severity: "error", 
                });
              } else {
                this.messageService.clear();
                this.messageService.add({
                key: "root-msg-box",
                detail: action.payload.approvalStatus + " Successfully.",
                sticky: true,
                severity: "success",
            });
          }
              this.store.dispatch(
                fromEditActions.fetchCurrentStock({
                  id: (action.payload.stockEntryVo?.id || "").toString(),
                })
              );
              setTimeout(() => this.location.back(), 300);
              return fromEditActions.updateStockStatusSuccess();
            }),
            catchError((err) => {
              Loading.remove();
              this.messageService.clear();
              this.messageService.add({
                severity: "error",
                detail: err.error.message,
                key: "root-msg-box",
                life: 3000,
              });
              return EMPTY;
            })
          )
      )
    )
  );

  private buildApprovalPayload = (
    payload: components["schemas"]["StockApprovalInputVo"]
  ): components["schemas"]["StockApprovalInputVo"] => {
    return {
      approvalStatus: payload.approvalStatus,
      stockEntryVo: { id: payload.stockEntryVo?.id },
      userType: payload.userType,
      remarks: payload.remarks,
      outletId: payload.outletId,
      stockStatus:payload.stockStatus

    };
  };
}
