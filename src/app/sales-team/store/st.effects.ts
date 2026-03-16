import { Location } from "@angular/common";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { BaService } from "@ojb/ba";
import { components } from "@ojb/shared";
import { Loading } from "notiflix";
import { MessageService } from "primeng/api";
import { EMPTY, catchError, map, switchMap, tap, withLatestFrom } from "rxjs";
import { fromStActions } from "./st.action";
import { selectAppliedFilters, selectStPaginted } from "./st.selectors";
import { IFilters } from "./st.state";

@Injectable()
export class StEffects {
  constructor(
    private actions$: Actions,
    private baService: BaService,
    private store: Store,
    private router: Router,
    private location: Location,
    private messageService: MessageService
  ) {}

  saveBa = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStActions.save),
      tap((_) => Loading.pulse()),
      map((action) => {
        return this.buildSaveBaPayload(action);
      }),
      switchMap((payload) =>
        this.baService.saveBa(payload).pipe(
          map((res) => {
            Loading.remove();
            this.messageService.clear();
            this.messageService.add({
              key: "root-msg-box",
              severity: "success",
              detail: res.message,
              life: 5000,
            });
            setTimeout(() => this.location.back(), 200);
            return fromStActions.saveSuccess();
          }),
          catchError((err) => {
            Loading.remove();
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

  private buildSaveBaPayload(action: any) {
    console.log("payload: ", action);

    const payload: components["schemas"]["UserDetailsVo"] = {
      ...action.payload,
      fullName: action.payload.fullName,
      contactNumber: action.payload.contactNumber,
      userType: action.payload.userType,
      salary: action.payload.salary,
      assotiateOutlet: [],
      reportingTo: action.payload.reportingTo,
      state: action.payload.state,
      productDivision:  action.payload.productDivision,
      dateOfJoining: action.payload.dateOfJoining,
      createdBy: 1,
    };
    return payload;
  }

  fetch = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStActions.fetch),
      withLatestFrom(this.store.select(selectStPaginted)),
      tap(() => Loading.pulse()),
      map(([action, baPaginated]) => {
        const { data, ...rest } = baPaginated;
        const payload: IFilters = {
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
          fullName: action.payload.fullName !== undefined ? action.payload.fullName: rest.filters.fullName,
          userType: action.payload.userType !== undefined
            ? action.payload.userType
            : rest.filters.userType,
          formType: action.payload.formType
            ? action.payload.formType
            : rest.filters.formType,
          username: action.payload.username !== undefined
            ? action.payload.username
            : rest.filters.username,
          companyZone: action.payload.companyZone
            ? action.payload.companyZone
            : rest.filters.companyZone,
          outlet: action.payload.outlet
            ? action.payload.outlet
            : rest.filters.outlet,
          reportingTo: action.payload.reportingTo !== undefined
            ? action.payload.reportingTo
            : rest.filters.reportingTo,
        };
        return payload;
      }),
      switchMap((payload) =>
        this.baService.fetch(this.buildPayload(payload)).pipe(
          map((res) => {
            Loading.remove();
            return fromStActions.fetchSuccess({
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
    payload: IFilters
  ): components["schemas"]["UserSearchInputVo"] {
    return {
      ...payload,
      outletId: payload.outlet?.id,
      reportingTo: payload.reportingTo?.id?.toString(),
      companyZone: payload.companyZone?.id,
      userType: payload.userType?.id,
    };
  }

  fetchCurrentBa = createEffect(() =>
    this.actions$.pipe(
      ofType(fromStActions.fetchCurrentSt),
      switchMap((action) =>
        this.baService.fetchBaById(Number(action.id)).pipe(
          map((res) =>
            fromStActions.fetchCurrentStSuccess({
              data: res.data,
            })
          ),
          catchError((err) => {
            Loading.remove();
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
      ofType(fromStActions.clearFilters),
      map((_) =>
        fromStActions.fetch({ payload: { page: 1, size: 10, formType: "ST" } })
      )
    )
  );
  updateStatus = createEffect(() =>
      this.actions$.pipe(
        ofType(fromStActions.toggleUserState),
        withLatestFrom(this.store.select(selectAppliedFilters)),
        switchMap(([action, filters]) =>
          this.baService.toggleUserState(action.payload).pipe(
            map((res) => fromStActions.fetch({ payload: filters })),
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
  leaveSt = createEffect(() =>
      this.actions$.pipe(
        ofType(fromStActions.releaseSt),
        tap(() => Loading.pulse()),
        switchMap((action) =>
          this.baService.leaveba(action.payload).pipe(
            map((res: any) => {
              console.log(res);
              this.store.dispatch(
                fromStActions.fetch({
                  payload: { page: 1, size: 10, formType: "ST" },
                })
              );
              Loading.remove();
              return fromStActions.StLeave();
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
