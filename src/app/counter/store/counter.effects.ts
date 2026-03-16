import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { components, fromRootActions } from "@ojb/shared";
import { Loading } from "notiflix";
import { MessageService } from "primeng/api";
import { EMPTY, catchError, map, switchMap, tap, withLatestFrom } from "rxjs";
import { fromOutletActions } from "./counter.actions";
import {
  selectAppliedFilters,
  selectOutletPaginated,
} from "./counter.selectors";
import { IFilters } from "./counter.state";
import { OutletService } from "./outlet.service";

@Injectable()
export class CounterEffect {
  constructor(
    private actions$: Actions,
    private outletService: OutletService,
    private store: Store,
    private messageService: MessageService,
    private router: Router
  ) {}

  fetch = createEffect(() =>
    this.actions$.pipe(
      ofType(fromOutletActions.search),
      withLatestFrom(this.store.select(selectOutletPaginated)),
      tap(() => Loading.pulse()),
      map(([action, outletPaginated]) => {
        const { data, ...rest } = outletPaginated;
        const payload: IFilters = {
          searchInput: action.payload.searchInput,
          // ba: action.payload.ba ? action.payload.ba : rest.filters.ba,
          // so: action.payload.so || rest.filters.so,
          // outletChannel:
          //   action.payload.outletChannel || rest.filters.outletChannel,
          // outletCode: action.payload.outletCode || rest.filters.outletCode,
          // outletName: action.payload.outletName || rest.filters.outletName,
          ba:
            action.payload.ba !== undefined
              ? action.payload.ba
              : rest.filters.ba,
          so:
            action.payload.so !== undefined
              ? action.payload.so
              : rest.filters.so,
          outletChannel:
            action.payload.outletChannel !== undefined
              ? action.payload.outletChannel
              : rest.filters.outletChannel,
          outletCode:
            action.payload.outletCode !== undefined
              ? action.payload.outletCode
              : rest.filters.outletCode,
          outletName:
            action.payload.outletName !== undefined
              ? action.payload.outletName
              : rest.filters.outletName,
          page: action.payload.page ? action.payload.page : rest.page,
          size: action.payload.size ? action.payload.size : rest.size,
        };
        return payload;
      }),
      switchMap((payload) =>
        this.outletService.searchView(this.buildPayload(payload)).pipe(
          map((res) => {
            Loading.remove();
            return fromOutletActions.searchSuccess({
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
  ): components["schemas"]["OutletInputVo"] {
    return {
      ...payload,
      outletChannel: payload.outletChannel?.id,
      ba: payload.ba?.id || undefined,
      so: payload.so?.id || undefined,
      searchInput: payload.searchInput,
    };
  }

  updateStatus = createEffect(() =>
    this.actions$.pipe(
      ofType(fromOutletActions.toggleOutletState),
      withLatestFrom(this.store.select(selectAppliedFilters)),
      switchMap(([action, filters]) =>
        this.outletService.updateStatus(action.payload).pipe(
          map((res) => fromOutletActions.search({ payload: filters })),
          catchError((err) => {
            console.log(err);
            this.messageService.clear();
            this.messageService.add({
              key: "root-msg-box",
              detail: err.error.message,
              severity: "error",
              sticky: true,
            });
            this.store.dispatch(fromOutletActions.search({ payload: filters }));
            return EMPTY;
          })
        )
      )
    )
  );

  fetchOutletById = createEffect(() =>
    this.actions$.pipe(
      ofType(fromOutletActions.findOutletById),
      tap(() => Loading.pulse()),
      switchMap((action) =>
        this.outletService.fetchOutletById(Number(action.id)).pipe(
          map((res) => {
            Loading.remove();
            return fromOutletActions.findOutletByIdSuccess({
              data: res.data,
            });
          }),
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

  fetchAllBeatNAme = createEffect(() =>
    this.actions$.pipe(
      ofType(fromOutletActions.fetchAllBeatName),
      switchMap((action) =>
        this.outletService.fetchAllBeatName().pipe(
          map((res) =>
            fromOutletActions.FetchAllBeatNameSuccess({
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

  updateBeatNAme = createEffect(() =>
    this.actions$.pipe(
      ofType(fromOutletActions.updateOutlet),
      tap((_) => Loading.pulse()),
      map((action) => {
        return this.buildUpdateOutletPayload(action);
      }),
      switchMap((payload) =>
        this.outletService.updateOutletBeat(payload).pipe(
          map((res) => {
            Loading.remove();
            return fromOutletActions.updateOutletSuccess();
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

  clearFilters = createEffect(() =>
    this.actions$.pipe(
      ofType(fromOutletActions.clearFilters),
      map((_) => fromOutletActions.search({ payload: { page: 1, size: 10 } }))
    )
  );

  private buildUpdateOutletPayload(action: any) {
    console.log("payload: ", action);

    const latitude =
      action.latitude && action.latitude.trim() !== ""
        ? action.latitude
        : undefined;
    const longitude =
      action.longitude && action.longitude.trim() !== ""
        ? action.longitude
        : undefined;

    const paylod = {
      id: action.id,
      market: action.market,
      beat: action.beat,
      latitude: latitude,
      longitude: longitude,
    };
    console.log(paylod);

    return paylod;
  }
  create = createEffect(() =>
    this.actions$.pipe(
      ofType(fromOutletActions.create),
      tap((_) => Loading.pulse()),
      map((action) => {
        const formData = action.formData;
        const payload: components["schemas"]["OutletVo"] = {
          id: formData.id,
          outletName: formData.outletName,
          outletCode: formData.outletCode,
          outletType: formData.outletType?.id,
          outletChannel: formData.outletChannel?.id,
          market: formData.marketName,
          beat: formData.beatName?.id,
          productDivision: formData.division.id,
          companyZone: formData.zone.id,
          ownerFullName: formData.ownerFullName,
          ownerContactNumber: formData.ownerContactNumber?.toString(),
          address: formData.address,
          city: formData.city,
          regionName: formData.region,
          pin: formData.pin,
          latitude: formData.latitude?.toString(),
          longitude: formData.longitude?.toString(),
          isActive: true,
          createdBy: Number(localStorage.getItem("id") || 1),
        };
        return payload;
      }),
      switchMap((payload) =>
        this.outletService.create(payload).pipe(
          map((res) => {
            Loading.remove();
            this.messageService.clear();
            this.messageService.add({
              key: "root-msg-box",
              severity: "success",
              detail: res.message,
              life: 5000,
            });
            setTimeout(() => this.router.navigateByUrl("/counters"), 200);
            return fromOutletActions.createSuccess();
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
  // fetch = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(fromOutletActions.search),
  //     withLatestFrom(this.store.select(selectOutletPaginated)),
  //     map(([action, outletPaginated]) => {
  //       const { data, ...rest } = outletPaginated;
  //       const payload: IFilters = {
  //         searchInput: action.payload.searchInput,
  //         ba: action.payload.ba ? action.payload.ba : rest.filters.ba,
  //         so: action.payload.so || rest.filters.so,
  //         outletChannel:
  //           action.payload.outletChannel || rest.filters.outletChannel,
  //         outletCode: action.payload.outletCode || rest.filters.outletCode,
  //         outletName: action.payload.outletName || rest.filters.outletName,
  //         page: action.payload.page ? action.payload.page : rest.page,
  //         size: action.payload.size ? action.payload.size : rest.size,
  //       };
  //       return payload;
  //     }),
  //     switchMap((payload) =>
  //       this.outletService.searchView(this.buildPayload(payload)).pipe(
  //         map((res) => {
  //           return fromOutletActions.searchSuccess({
  //             page: Number(payload.page),
  //             size: Number(payload.size),
  //             filters: {
  //               ...payload,
  //             },
  //             data: res.data,
  //             recordCount: res.recordCount,
  //           });
  //         }),
  //         catchError((err) => {
  //           fromRootActions.errorOccured({
  //             message: err.message,
  //             msgBoxKey: "root-msg-box",
  //           });
  //           return EMPTY;
  //         })
  //       )
  //     )
  //   )
  // );
}
