import { Location } from "@angular/common";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { components } from "@ojb/shared";
import * as moment from "moment";
import { Loading } from "notiflix";
import { MessageService } from "primeng/api";
import { EMPTY, catchError, map, switchMap, tap, withLatestFrom } from "rxjs";
import { fromBaActions } from "./ba.actions";
import { selectAppliedFilters, selectBaPaginted } from "./ba.selectors";
import { BaService } from "./ba.service";
import { IFilters } from "./ba.state";
import { log } from "console";

@Injectable()
export class BaEffects {
  constructor(
    private actions$: Actions,
    private store: Store,
    private baService: BaService,
    private router: Router,
    private location: Location,
    private messageService: MessageService
  ) {}

  saveBa = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBaActions.save),
      tap((_) => Loading.pulse()),
      map((action) => {
        return this.buildSaveBaPayload(action);
        
        
      }),
      switchMap((payload) =>{
        console.log(payload);
        
        return this.baService.saveBa(payload).pipe(
          map((res) => {
            Loading.remove();
            setTimeout(() => this.location.back(), 200);
            return fromBaActions.saveSuccess();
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

      }
      )
    )
  );

  private buildSaveBaPayload(action: any) {
    const payload: components["schemas"]["UserDetailsVo"] = {
      ...action.payload,
      fullName: action.payload.fullName,
      contactNumber: action.payload.contactNumber,
      userType: action.payload.userType,
      employeeType: { id: action.payload.employeeType?.id },
      salary: action.payload.salary,
      assotiateOutlet: action.payload.assotiateOutlet.map((_: any) => ({
        id: _.id,
      })),
      reportingTo: action.payload.reportingTo,
      state: action.payload.state,
      productDivision: { id: action.payload.productDivision?.id },
      dateOfJoining: moment(action.payload.dateOfJoining)
        .format("YYYY-MM-DD")
        .toString(),
      createdBy: 1,
    };

    console.log("payload", payload);

    return payload;
  }

  fetch = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBaActions.fetch),
      withLatestFrom(this.store.select(selectBaPaginted)),
      tap(() => Loading.pulse()),
      map(([action, baPaginated]) => {
        const { data, ...rest } = baPaginated;
        const payload: IFilters = {
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
          fullName: action.payload.fullName
            ? action.payload.fullName
            : rest.filters.fullName,
          userType: action.payload.userType
            ? action.payload.userType
            : rest.filters.userType,
          formType: action.payload.formType
            ? action.payload.formType
            : rest.filters.formType,
          username: action.payload.username
            ? action.payload.username
            : rest.filters.username,
          companyZone: action.payload.companyZone
            ? action.payload.companyZone
            : rest.filters.companyZone,
          outlet: action.payload.outlet
            ? action.payload.outlet
            : rest.filters.outlet,
          reportingTo: action.payload.reportingTo
            ? action.payload.reportingTo
            : rest.filters.reportingTo,
          divisionId: action.payload.divisionId || rest.filters.divisionId,
        };
        return payload;
      }),
      switchMap((payload) =>
        this.baService.fetch(this.buildPayload(payload)).pipe(
          map((res) => {
            Loading.remove();
            return fromBaActions.fetchSuccess({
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
    payload: IFilters
  ): components["schemas"]["UserSearchInputVo"] {
    return {
      ...payload,
      fullName: payload.fullName?.fullName,
      outletId: payload.outlet?.id,
      outletName: payload.outlet?.outletName,
      reportingTo: payload.reportingTo?.id?.toString(),
      companyZone: payload.companyZone?.id,
      divisionId: payload.divisionId?.id,
    };
  }

  fetchCurrentBa = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBaActions.fetchCurrentBa),
      switchMap((action) =>
        this.baService.fetchBaById(Number(action.id)).pipe(
          map((res) =>
            fromBaActions.fetchCurrentBaSuccess({
              data: res.data,
            })
          ),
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

  clearFilters = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBaActions.clearFilters),
      map((_) =>
        fromBaActions.fetch({ payload: { page: 1, size: 10, formType: "BA" } })
      )
    )
  );

  updateStatus = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBaActions.toggleUserState),
      withLatestFrom(this.store.select(selectAppliedFilters)),
      switchMap(([action, filters]) =>
        this.baService.toggleUserState(action.payload).pipe(
          map((res) => fromBaActions.fetch({ payload: filters })),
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

  exportba = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBaActions.exportBa),
      tap(() => Loading.pulse()),
      switchMap(() =>
        this.baService.export().pipe(
          map((res: any) => {
            const blob = new Blob([res], {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });
            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.download = "BA_USERS";
            link.click();
            Loading.remove();
            return fromBaActions.BaExported();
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

  leaveba = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBaActions.releaseBa),
      switchMap((action) =>
        this.baService.leaveba(action.payload).pipe(
          map((res: any) => {
            console.log(res);
            this.store.dispatch(
              fromBaActions.fetch({
                payload: { page: 1, size: 10, formType: "BA" },
              })
            );
            Loading.remove();
            return fromBaActions.BaLeave();
          })
        )
      ),
      catchError((err) => {
        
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

  loadOutletAssociations = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBaActions.loadOutletAssociations),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.baService.loadOutletAssociations(action.id).pipe(
          map((res: any) => {
            Loading.remove();
            return fromBaActions.loadOutletAssociationsSuccess({
              data: res.data,
            });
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
  removeOutletAssocation = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBaActions.removeOutletAssociation),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.baService.removeOutletAssociation(action.asscId).pipe(
          map((res: any) => {
            console.log(res);
            Loading.remove();
            this.store.dispatch(
              fromBaActions.loadOutletAssociations({ id: action.outletId })
            );
            return fromBaActions.removeOutletAssociationSuccess();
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
