import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { SharedService, components, fromRootActions } from "@ojb/shared";
import * as moment from "moment";
import { Loading } from "notiflix";
import { MessageService } from "primeng/api";
import { EMPTY, catchError, map, switchMap, tap, withLatestFrom } from "rxjs";
import { fromTargetActions } from "./target.actions";
import { selectTargetPaginated } from "./target.selectors";
import { TargetService } from "./target.service";
import { IFilters } from "./target.state";

@Injectable()
export class TargetEffect {
  constructor(
    private actions$: Actions,
    private store: Store,
    private messageService: MessageService,
    private sharedService: SharedService,
    private targetService: TargetService
  ) {}

  fetch = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTargetActions.search),
      withLatestFrom(this.store.select(selectTargetPaginated)),
      map(([action, targetPaginated]) => {
        const { data, ...rest } = targetPaginated;
        const payload: IFilters = {
          duration: action.payload.duration || rest.filters.duration,
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
        };
        return payload;
      }),
      switchMap((payload) =>
        this.targetService.search(this.buildPayload(payload)).pipe(
          map((res) => {
            return fromTargetActions.searchSuccess({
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
  ): components["schemas"]["SearchTargetDto"] {
    return {
      page: payload.page,
      size: payload.size,
      month: this.sharedService.getMonthEnum(
        moment(payload.duration).month()
      ) as any,
      year: moment(payload.duration).year(),
    };
  }

  clearFilters = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTargetActions.clearFilters),
      map((_) => fromTargetActions.search({ payload: { page: 1, size: 10 } }))
    )
  );

  exportTarget = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTargetActions.exportTarget),
      tap(() => Loading.pulse()),
      tap((_) => {
        console.log(moment(_.payload.duration).month());
      }),
      map((action) => ({
        month: this.sharedService.getMonthEnum(
          moment(action.payload.duration).month()
        ),
        year: moment(action.payload.duration).year(),
        division: action.payload.division.id,
        zone: action.payload.zone?.id,
      })),

      tap((_) => console.log(_)),
      switchMap((payload) =>
        this.targetService
          .export(
            payload.month as any,
            payload.year,
            payload.division || 0,
            payload.zone || 0
          )
          .pipe(
            map((res: any) => {
              const blob = new Blob([res], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
              });
              const link = document.createElement("a");
              link.href = window.URL.createObjectURL(blob);
              link.download =
                "BA_TARGET_" +
                  payload.division +
                  "_" +
                  payload.month +
                  "_" +
                  payload.year +
                  "_" +
                  payload.zone || "";
              link.click();
              Loading.remove();
              return fromTargetActions.exportedTarget();
            })
          )
      ),
      catchError((err) => {
        Loading.remove();
        console.log(err);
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
      ofType(fromTargetActions.uploadTarget),
      tap(() => Loading.pulse()),
      switchMap((payload) =>
        this.targetService.upload(payload.file).pipe(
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
              fromTargetActions.search({ payload: { page: 1, size: 10 } })
            );
            return fromTargetActions.uploadTargetSuccess();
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

  syncTargets = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTargetActions.syncTarget),
      tap(() => Loading.pulse()),
      switchMap((payload) =>
        this.targetService.sync().pipe(
          map((res: any) => {
            Loading.remove();
            this.messageService.clear();
            this.messageService.add({
              key: "root-msg-box",
              severity: "success",
              detail: res.message,
              sticky: true,
            });
            this.store.dispatch(
              fromTargetActions.search({ payload: { page: 1, size: 10 } })
            );
            return fromTargetActions.syncTargetSuccess();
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
}
