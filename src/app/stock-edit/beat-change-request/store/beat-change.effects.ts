import { Injectable } from "@angular/core";
import { act, Actions, createEffect, ofType } from "@ngrx/effects";
import { fromBeatChangeAction } from "./beat-change.action";
import { catchError, EMPTY, map, switchMap, tap, withLatestFrom } from "rxjs";
import { Store } from "@ngrx/store";
import { selectBeatChangePaginated } from "./beat-change.selectors";
import { IFilters } from "./beat-change.state";
import { BeatChangeService } from "./beat-change.service";
import { components, fromRootActions } from "@ojb/shared";
import { MessageService } from "primeng/api";
import { Loading } from "notiflix";
import { Location } from "@angular/common";
import { rest } from "lodash";
import * as moment from "moment";

@Injectable()
export class BeatChangeEffects {
  constructor(
    private actions$: Actions,
    private store: Store,
    private beatChangeService: BeatChangeService,
    private messageService: MessageService,
    private location: Location
  ) {}

  fetch = createEffect(() =>
    this.actions$.pipe(
      tap((action) => console.log("Action received: ", action)),
      ofType(fromBeatChangeAction.fetch),
      withLatestFrom(this.store.select(selectBeatChangePaginated)),
      tap((_) => Loading.pulse()),
      map(([action, beatChangePaginated]) => {
        const { data, ...rest } = beatChangePaginated;
        const payload: IFilters = {
          planStatus: action.payload.planStatus
            ? action.payload.planStatus
            : rest.filters.planStatus,
          soId:
            action.payload.soId !== undefined
              ? action.payload.soId
              : rest.filters.soId,
          fromDate: action.payload.fromDate
            ? action.payload.fromDate
            : rest.filters.fromDate,
          toDate: action.payload.toDate
            ? action.payload.toDate
            : rest.filters.toDate,
          beatId: action.payload.beatId
            ? action.payload.beatId
            : rest.filters.beatId,
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
        };

        console.log("payload values:", payload);
        return payload;
      }),
      switchMap((payload) =>
        this.beatChangeService.fetch(this.buildBeatSavePayload(payload)).pipe(
          map((res) => {
            Loading.remove();
            return fromBeatChangeAction.fetchSuccess({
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

  private buildBeatSavePayload(
    payload: IFilters
  ): components["schemas"]["BeatChangeSearchInputVo"] {
    let beatName = undefined;
    return {
      ...payload,
      soId: payload.soId?.id,
      beatId: payload.beatId?.id,
      fromDate: payload.fromDate
        ? moment(payload.fromDate).format("yy-MM-DD")
        : undefined,
      toDate: payload.toDate
        ? moment(payload.toDate).format("yy-MM-DD")
        : undefined,
    };
  }

  clearFilters = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBeatChangeAction.clearFilters),
      map((_) => fromBeatChangeAction.fetch({ payload: { page: 1, size: 10 } }))
    )
  );

  fetchCurrentBeatChange = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBeatChangeAction.fetchCurrentBeatChange),
      switchMap((action) =>
        this.beatChangeService.fetchById(Number(action.id)).pipe(
          map((res) =>
            fromBeatChangeAction.fetchCurrentBeatChangeSuccess({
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

  updateBeatChangeApprovalStatus = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBeatChangeAction.updateBeatChangeStatus),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.beatChangeService
          .updateApprovalStatus(this.buildApprovalPayload(action.payload))
          .pipe(
            map((res) => {
              Loading.remove();
              if (res.status === 409) {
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
                  detail: action.payload.planStatus + " Successfully.",
                  sticky: true,
                  severity: "success",
                });
              }
              this.store.dispatch(
                fromBeatChangeAction.fetchCurrentBeatChange({
                  id: (action.payload.beatChangeReqVo?.id || "").toString(),
                })
              );
              setTimeout(() => this.location.back(), 300);
              return fromBeatChangeAction.updateBeatChangeStatusSuccess();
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
    payload: components["schemas"]["BeatChangeReqApproval"]
  ): components["schemas"]["BeatChangeReqApproval"] => {
    return {
      beatChangeReqVo: { id: payload.beatChangeReqVo?.id },
      planStatus: payload.planStatus,
      remarks: payload.remarks,
      userType: payload.userType,
    };
  };
}
