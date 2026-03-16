import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { create } from "lodash";
import { fromChangeRequestAtions } from "./change-request.actions";
import { catchError, EMPTY, map, switchMap, tap, withLatestFrom } from "rxjs";
import { selectAppliedFilters, selectChangeRequestPaginted } from "./change-request.selectors";
import { IFilters } from "./change-request.state";
import { Store } from "@ngrx/store";
import { MessageService } from "primeng/api";
import { ChangeRequestService } from "./change-request.service";
import { components } from "@ojb/shared";
import * as moment from "moment";
import { Loading } from "notiflix";

@Injectable()
export class ChangeRequestEffect {
  constructor(
    private actions$: Actions,
    private store: Store,
    private messageService: MessageService,
    private changeRequestService: ChangeRequestService
  ) {}

  fetch = createEffect(() =>
    this.actions$.pipe(
      ofType(fromChangeRequestAtions.fetch),
      tap(() => console.log('Action fetched!')),
      withLatestFrom(this.store.select(selectChangeRequestPaginted)),
      map(([action, changeRequestPaginated]) => {
        const { data, ...rest } = changeRequestPaginated;
        const payload: IFilters = {
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
          rqstDate:
            action.payload.rqstDate !== undefined
              ? action.payload.rqstDate
              : rest.filters.rqstDate,
          user:
            action.payload.user !== undefined
              ? action.payload.user
              : rest.filters.user,
        };
        return payload;
      }),
      switchMap((payload) =>
        this.changeRequestService.fetch(this.buildPayload(payload)).pipe(
          map((res) => {
            return fromChangeRequestAtions.fetchSuccess({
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

  private buildPayload(
    payload : IFilters
  ):components["schemas"]["ChangeRequestInputVo"]{
    let fromDate = undefined;
    let toDate = undefined;
    return{
        ...payload,
        soId: payload.user?.id,
        fromDate: fromDate ? moment(fromDate).format("yy-MM-DD") : undefined,
        toDate: toDate ? moment(toDate).format("yy-MM-DD") : undefined,
    }
  };

  updateStatus =  createEffect(()=>
  this.actions$.pipe(
    ofType(fromChangeRequestAtions.changeStatus),
    withLatestFrom(this.store.select(selectAppliedFilters)),
    switchMap(([action, filters]) =>
      this.changeRequestService.updateStatus(action.payload).pipe(
        map((res)=>fromChangeRequestAtions.fetch({payload:filters})),
        catchError((err) => {
          Loading.remove();
          this.messageService.clear();
            this.messageService.add({
              key: "root-msg-box",
              detail: err.error.message,
              severity: "error",
            });
            return EMPTY;
        }
      )

  ))))
}
