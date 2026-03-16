import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { ApiService, components, fromRootActions } from "@ojb/shared";
import * as moment from "moment";
import { Loading } from "notiflix";
import { MessageService } from "primeng/api";
import { EMPTY, catchError, map, switchMap, tap, withLatestFrom } from "rxjs";
import { fromActivityActions } from "./activity.actions";
import { selectActivityPaginated } from "./activity.selectors";
import { ActivityService } from "./activity.service";
import { IExportFilter, IFilters, activityType } from "./activity.state";

@Injectable({ providedIn: "root" })
export class ActivityEffects {
  constructor(
    private actions$: Actions,
    private activityService: ActivityService,
    private store: Store,
    private apiService: ApiService,
    private messageService: MessageService
  ) {}

  fetch = createEffect(() =>
    this.actions$.pipe(
      ofType(fromActivityActions.fetchAllActivity),
      withLatestFrom(this.store.select(selectActivityPaginated)),
      map(([action, baPaginated]) => {
        const { data, ...rest } = baPaginated;
        // const payload: IFilters = {
        //   page: action.payload.page ? action.payload.page : rest.page,
        //   size: action.payload.size ? action.payload.size : rest.size,
        //   outlet: action.payload.outlet
        //     ? action.payload.outlet
        //     : rest.filters.outlet,
        //   activityType: action.payload.activityType
        //     ? action.payload.activityType
        //     : rest.filters.activityType,
        //   activityDate: action.payload.activityDate
        //     ? action.payload.activityDate
        //     : rest.filters.activityDate,
        //   userId: action.payload.userId
        //     ? action.payload.userId
        //     : rest.filters.userId,
        // };
        const payload: IFilters = {
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
          outlet: action.payload.outlet !==undefined ?  action.payload.outlet : rest.filters.outlet,
          activityType: action.payload.activityType !==undefined ? action.payload.activityType : rest.filters.activityType,
          activityDate: action.payload.activityDate !==undefined ? action.payload.activityDate : rest.filters.activityDate,
          userId: action.payload.userId !==undefined ? action.payload.userId : rest.filters.userId,
        };
        console.log("effects----------->>",payload);
        
        return payload;
      }),
      switchMap((payload) =>
        this.activityService
          .fetchAllActivities(this.buildPayload(payload))
          .pipe(
            map((res) => {
              return fromActivityActions.fetchAllActivitySuccess({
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
  ): components["schemas"]["UserActivitySearchInputVo"] {
    let fromDate;
    let toDate;
    if (payload.activityDate) {
      fromDate = payload.activityDate[0];
      toDate = payload.activityDate[1] ? payload.activityDate[1] : fromDate;
    }
    return {
      userId: payload.userId?.id,
      activityType: payload.activityType,
      outlet: payload.outlet?.id,
      fromDate: fromDate ? moment(fromDate).format("yy-MM-DD") : undefined,
      toDate: toDate ? moment(toDate).format("yy-MM-DD") : undefined,
      page: payload.page,
      size: payload.size,
    };
  }

  fetchUserActivity = createEffect(() =>
    this.actions$.pipe(
      ofType(fromActivityActions.fetchUserActivity),
      tap((_) => console.log("payload: ", _.payload)),
      switchMap((action) =>
        this.activityService
          .fetchUserActivity(action.payload)
          .pipe(
            map((res) =>
              fromActivityActions.fetchUserActivitySuccess({ data: res.data })
            )
          )
      )
    )
  );

  exportActivity = createEffect(() =>
    this.actions$.pipe(
      ofType(fromActivityActions.exportActivity),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.activityService
          .exportActivity(this.buildExportFilterPayload(action.payload) as any)
          .pipe(
            map((res: any) => {
              const blob = new Blob([res], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
              });
              const link = document.createElement("a");
              link.href = window.URL.createObjectURL(blob);
              link.download = "BA_ACTIVITY";
              link.click();
              Loading.remove();
              return fromActivityActions.exportActivitySuccess();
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
        return EMPTY;
      })
    )
  );
  private buildExportFilterPayload(
    payload: IExportFilter
  ): components["schemas"]["UserActivityInputDto"] {
    let fromDate = undefined;
    let toDate = undefined;

    if (payload.rqstDate) {
      fromDate = payload.rqstDate[0];
      toDate = payload.rqstDate[1] ? payload.rqstDate[1] : fromDate;
    }
    return {
      fromDate: fromDate ? moment(fromDate).format("yy-MM-DD") : undefined,
      toDate: toDate ? moment(toDate).format("yy-MM-DD") : undefined,
      userID: payload.user?.map((_) => _.id) as any,
    };
  }

  exportAttndnceActivity = createEffect(() =>
    this.actions$.pipe(
      ofType(fromActivityActions.exportActivityAttndnce),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.activityService
          .exportActivity(
            this.buildAttndnceExportFilterPayload(action.payload) as any
          )
          .pipe(
            map((res: any) => {
              const blob = new Blob([res], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
              });
              const link = document.createElement("a");
              link.href = window.URL.createObjectURL(blob);
              link.download = "BA_ACTIVITY";
              link.click();
              Loading.remove();
              return fromActivityActions.exportActivityAttndnceSuccess();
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
        return EMPTY;
      })
    )
  );
  private buildAttndnceExportFilterPayload(
    payload: IExportFilter
  ): components["schemas"]["UserActivityInputDto"] {
    let fromDate = undefined;
    let toDate = undefined;
    let activities: activityType[] = [
      "comp_off",
      "leave",
      "office_work",
      "store_login",
      "store_logout",
    ];
    if (payload.rqstDate) {
      fromDate = payload.rqstDate[0];
      toDate = payload.rqstDate[1] ? payload.rqstDate[1] : fromDate;
    }
    return {
      fromDate: fromDate ? moment(fromDate).format("yy-MM-DD") : undefined,
      toDate: toDate ? moment(toDate).format("yy-MM-DD") : undefined,
      userID: payload.user?.map((_) => _.id) as any,
      activityType: activities,
    };
  }

  clearFilters = createEffect(() =>
    this.actions$.pipe(
      ofType(fromActivityActions.clearFilters),
      map((_) =>
        fromActivityActions.fetchAllActivity({ payload: { page: 1, size: 20 } })
      )
    )
  );

  // fetchActiveInactiveCount= createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(fromActivityActions.fetchActiveInactiveCount),
  //     tap((_) => Loading.pulse()),
  //     switchMap((action) =>
  //       this.activityService
  //         .fetchActiveInactiveCount()
  //         .pipe(
  //           map((res) =>{
  //             Loading.remove()
  //            return fromActivityActions.fetchActiveInactiveCountSuccess()
  //           }
              

  //           )
  //         )
  //     )
  //   )
  // );
}
