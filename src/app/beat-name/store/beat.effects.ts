import { Injectable } from "@angular/core";
import { Actions, act, createEffect, ofType } from "@ngrx/effects";
import { Action, Store } from "@ngrx/store";
import { formBeatnameAction } from "./beat.actions";
import { Loading } from "notiflix";
import { EMPTY, Observable, catchError, map, switchMap, tap, withLatestFrom } from "rxjs";
import { BeatNameService } from "./beat.service";
import { format } from "path";
import { MessageService } from "primeng/api";
import { components, fromRootActions } from "@ojb/shared";
import { log } from "console";
import { selectAppliedFilters, selectBeatNamePaginted } from "./beat.selectors";
import { IFilters } from "./beat.state";
import { beatActions } from "./BeatActions.types";
import { create } from "lodash";

@Injectable()
export class BeatNameEffects {

    constructor(
        private actions$: Actions,
        private beatNameService: BeatNameService,
        private store: Store,
        private messageService: MessageService
    ) { }

    saveBeatName = createEffect(() =>
        this.actions$.pipe(
            ofType(formBeatnameAction.saveBeatName),
            tap((_) => { Loading.pulse() }),
            map((action) => {
                return  this.buildBeatNamePayload(action);
            }),
            switchMap((payload) =>
                this.beatNameService.saveBeatName(payload).pipe(
                        map((res) => {
                            Loading.remove();

                            const isUpdate = !!payload.id;
                            this.messageService.add({
                              key: 'root-msg-box',
                              detail: isUpdate
                                ? 'Beat Updated Successfully.'
                                : 'New Beat Created Successfully.',
                              severity: 'success',
                            });

                            this.store.dispatch(
                                formBeatnameAction.fetch({ payload: { page: 1, size: 10 } })
                            );
                            return formBeatnameAction.saveSuccess();
                        }),
                        catchError((err: any) => {
                            Loading.remove();
                            console.log("Error-----------> ", err);
                            this.messageService.clear();
                            this.messageService.add({
                                key: "root-msg-box",
                                detail: err.error?.message,
                                severity: "error",
                            });
                            return EMPTY;
                        })
                    )
            )
        )
    );

    private buildBeatNamePayload(action: any) {
        const payload: components['schemas']['CreateBeatInputDto'] = {
          ...action.payload,
          id: action.payload.id,
          beatName: action.payload.beatName,
          beatType: action.payload.beatType,
          companyZone: action.payload.companyZone,
          productDivision: action.payload.productDivision,
          associateDesignation: action.payload.associateDesignation,
          reportingTo: action.payload.reportingTo,
        }
        return payload;
    }
    

    fetch = createEffect(() =>
        this.actions$.pipe(
            ofType(formBeatnameAction.fetch),
            withLatestFrom(this.store.select(selectBeatNamePaginted)),
            tap((_) => Loading.pulse()),
            map(([action, beatPaginated]) => {
                const { data, ...rest } = beatPaginated;
                const payload: IFilters = {
                    beatName: action.payload.beatName !== undefined ? action.payload.beatName : rest.filters.beatName,
                    page: action.payload.page ? action.payload.page : rest.page,
                    size: action.payload.size ? action.payload.size : rest.size,
                };
                console.log('Payload values:', payload);
                return payload;
            }),
            switchMap((payload) =>
                this.beatNameService.fetch(this.buildBeatSavePayload(payload)).pipe(
                    map((res) => {
                        Loading.remove();
                        return formBeatnameAction.fetchSuccess({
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
        ))


    private buildBeatSavePayload(
        payload: IFilters
    ): components["schemas"]["BeatName"] {
        return {
            ...payload,
            beatName: payload.beatName?.beatName
        };
    };

    updateStatus = createEffect(() =>
        this.actions$.pipe(
            ofType(formBeatnameAction.toggleState),
            withLatestFrom(this.store.select(selectAppliedFilters)),
            switchMap(([action, filters]) =>
                this.beatNameService.updateStatus(action.payload).pipe(
                    map((res) => formBeatnameAction.fetch({ payload: filters })),
                    catchError((err) => {
                        console.log(err);
                        this.messageService.clear();
                        this.messageService.add({
                            key: "root-msg-box",
                            detail: err.error.message,
                            severity: "error",
                            sticky: true,
                        });
                        this.store.dispatch(formBeatnameAction.fetch({ payload: filters }));
                        return EMPTY;

                    })
                )
            )
        )
    )


    findBeatNameById = createEffect(() =>
        this.actions$.pipe(
            ofType(formBeatnameAction.findBeatNameById),
            switchMap((action) =>
                this.beatNameService.fetchBeatNameById(Number(action.id)).pipe(
                    map((res) =>
                        formBeatnameAction.findBeatNameByIdSuccess({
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
                ))
        ))

    clearfilters = createEffect(() =>
        this.actions$.pipe(
            ofType(formBeatnameAction.clearFilters),
            map((_) =>
            formBeatnameAction.fetch({ payload: { page: 1, size: 10 } }))
        ))
}