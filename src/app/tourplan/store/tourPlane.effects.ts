import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { fromTourPlanAction } from "./tourPlan.action";
import { catchError, EMPTY, map, of, switchMap, tap, throwError, withLatestFrom } from "rxjs";
import { Store } from "@ngrx/store";
import { selectAppliedFilters, selectTourPlanPaginated } from "./tourPlan.selectors";
import { IFilters } from "./tourPlan.state";
import { log } from "console";
import { TourPlanService } from "./tourPlan.service";
import { components, fromRootActions } from "@ojb/shared";
import { MessageService } from "primeng/api";
import { compact, create } from "lodash";
import { Loading } from "notiflix";
import { Location } from "@angular/common";

@Injectable()
export class TourPlanEffects {
  constructor(
    private actions$: Actions,
    private store: Store,
    private tourPlanService: TourPlanService,
    private messageService: MessageService,
    private location: Location
  ) {}

  fetch = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTourPlanAction.fetch),
      withLatestFrom(this.store.select(selectTourPlanPaginated)),
      tap((_) => Loading.pulse()),
      map(([action, tourPlanPaginated]) => {
        const { data, ...rest } = tourPlanPaginated;
        const payload: IFilters = {
          planStatus: action.payload.planStatus
            ? action.payload.planStatus
            : rest.filters.planStatus,
          soId:
            action.payload.soId
              ? action.payload.soId
              : rest.filters.soId,
          zoneId: action.payload.zoneId
              ? action.payload.zoneId
              : rest.filters.zoneId,
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
        };
        console.log("payload values:", payload);
        return payload;
      }),
      switchMap((payload) =>
        this.tourPlanService.fetch(this.buildBeatSavePayload(payload)).pipe(
          map((res) => {
            Loading.remove();
            return fromTourPlanAction.fetchSuccess({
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
  ): components["schemas"]["TourPlanInputVo"] {
    return {
      ...payload,
      soId: payload.soId?.id,
      zoneId:payload.zoneId?.id
    };
  }

  fetchTourPlanById = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTourPlanAction.fetchtourPlanById),
      switchMap((action) =>
        this.tourPlanService.fetchTourPlanById(Number(action.id)).pipe(
          map((res) =>
            fromTourPlanAction.fetchTourPlanByIdSuccess({
              data: res.data,
            })
          ),
          catchError((err) => {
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

  updateTourPlanApprovalStatus = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTourPlanAction.updateTourPlanStatus),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.tourPlanService
          .tourplanApproveReject(this.buildApprovalPayload(action.payload))
          .pipe(
            map((res) => {
              Loading.remove();
              if (res.status === 406) {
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
                fromTourPlanAction.fetchtourPlanById({
                  id: (action.payload.tourPlanVo?.id || "").toString(),
                })
              );
              setTimeout(() => this.location.back(), 300);
              return fromTourPlanAction.updateTourPlanStatusSuccess();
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
    payload: components["schemas"]["TourPlanApprovalVo"]
  ): components["schemas"]["TourPlanApprovalVo"] => {
    return{
      approvalStatus:payload.approvalStatus,
      tourPlanVo:{id:payload.tourPlanVo?.id},
      userType:payload.userType,
      remarks:payload.remarks,
      planStatus:payload.planStatus
    }
  }

  saveTotalDays = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTourPlanAction.saveTotalDay),
      tap((_) => Loading.pulse()),
      map((action) => {
        return  this.buildTotalDaysPayload(action);
      }),
      switchMap((payload)=>
      this.tourPlanService.SaveTourPlanDays(payload).pipe(
        map((res) => {
          Loading.remove();
          return  fromTourPlanAction.saveSuccess();
        }),
        catchError((err)=>{
          Loading.remove();
          this.messageService.clear();
          this.messageService.add({
            key: "root-msg-box",
            detail: err.error.message,
            severity: "error",
          });
          return EMPTY;
        })
      ))
    )
);

  private buildTotalDaysPayload(action: any) {
    const payload: components['schemas']['TourPlanDaysMst'] = {
      ...action.payload,
      noOfDays: action.payload.noOfDays,
      description: action.payload.description,
    }
    return payload;
  }

  fetchTourPlanDays = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTourPlanAction.fetchTourPlanDays),
      tap((_) => Loading.pulse()),
      switchMap((_) =>
        this.tourPlanService.getAllTourplanDays().pipe(
          map((res: any) => {
            Loading.remove();
            return fromTourPlanAction.fetchTourPlanDaysSuccess({
              data: res.data,
            });
          }),
          catchError((err: any) => {
            Loading.remove();
            console.log(err.error);
            return throwError(() => err);  
          })
        )
      )
    )
  );


  updateStatus = createEffect(() =>
      this.actions$.pipe(
        ofType(fromTourPlanAction.toggleState),
        withLatestFrom(this.store.select(selectAppliedFilters)),
        switchMap(([action, filters]) =>
          this.tourPlanService.updateStatus(action.payload).pipe(
            map(() => fromTourPlanAction.fetchTourPlanDays()),
            catchError((err) => {
              console.log(err);
              this.messageService.clear();
              this.messageService.add({
                key: "root-msg-box",
                detail: err.error.message,
                severity: "error",
                sticky: true,
              });
              this.store.dispatch(fromTourPlanAction.fetch({ payload: filters }));
              return EMPTY;
            })
          )
        )
      )
    );

    

  deleteTourPlanDay$ = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTourPlanAction.deleteTourPlanDay),
      switchMap(({ id }) =>
        this.tourPlanService.deleteTourPlanDay(id).pipe(
          map(() => fromTourPlanAction.deleteTourPlanDaySuccess({ id })),
          catchError((error) => {
            console.error('Error deleting tour plan day', error);
            return of(); 
          })
        )
      )
    )
  );

  //Refetch all tour plan days after delete
  refetchTourPlanDaysAfterDelete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTourPlanAction.deleteTourPlanDaySuccess),
      map(() => fromTourPlanAction.fetchTourPlanDays())
    )
  );


  clearfilters = createEffect(() =>
    this.actions$.pipe(
      ofType(fromTourPlanAction.clearFilters),
      map((_) =>
        fromTourPlanAction.fetch({ payload: { page: 1, size: 10 } }))
    ))

      
}
