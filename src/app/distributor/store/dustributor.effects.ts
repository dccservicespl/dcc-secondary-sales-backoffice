import { Injectable } from "@angular/core";
import { Actions, CreateEffectMetadata, act, createEffect, ofType } from "@ngrx/effects";
import { fromDistributorAction } from "./distributor.actions";
import { EMPTY, Observable, catchError, from, map, switchMap, tap, withLatestFrom } from "rxjs";
import { selectDistributorPaginted } from "./distributor.selectors";
import { IFilters } from "./distributor.state";
import { DistributorActions } from "./distributor-actions.type";
import { DistributorService } from "./distributor.service";
import { Store } from "@ngrx/store";
import { Router } from "@angular/router";
import { MessageService } from "primeng/api";
import { components, fromRootActions } from "@ojb/shared";
import { relativeTimeRounding } from "moment";
import { Loading } from "notiflix";
import { Location } from "@angular/common";
import { ActivityModule } from "src/app/activity/activity.module";

@Injectable()
export class DistributorEffect {


    constructor(
        private actions$: Actions,
        private store: Store,
        private distributorService: DistributorService,
        private messageService: MessageService,
        private location: Location,
    ) { }

    fetch = createEffect(() =>
        this.actions$.pipe(
            ofType(fromDistributorAction.fetch),
            tap(() => console.log('Effect triggered')),
            withLatestFrom(this.store.select(selectDistributorPaginted)),
            map(([action, distributorPaginate]) => {
                const { data, ...rest } = distributorPaginate;
                const payload: IFilters = {
                    page: action.payload.page ? action.payload.page : rest.page,
                    size: action.payload.size ? action.payload.size : rest.size,
                    distributorName: action.payload.distributorName
                        ? action.payload.distributorName
                        : rest.filters.distributorName,
                    companyZone: action.payload.companyZone
                        ? action.payload.companyZone
                        : rest.filters.companyZone,
                    region: action.payload.region
                        ? action.payload.region
                        : rest.filters.region,
                    userType: action.payload.userType
                        ? action.payload.userType
                        : rest.filters.userType,
                    associateName: action.payload.associateName
                        ? action.payload.associateName
                        : rest.filters.associateName,
                    // userId : action.payload. userId
                    //     ?action.payload.userId
                    //     :rest.filters.userId

                };
                console.log('Payload values:', payload);
                return payload;
            }),

            switchMap((payload) =>
                this.distributorService.fetch(this.buildPayload(payload)).pipe(
                    map((res) => {
                        Loading.remove();
                        return fromDistributorAction.fetchSuccess({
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

    private buildPayload(
        payload: IFilters
    ): components["schemas"]["DistributorInputVo"] {
        return {
            ...payload,
            distributorName: payload.distributorName?.distributorName,
            companyZone: payload.companyZone?.id,
            region: payload.region?.region,
            userId : payload.associateName?.userId,
            address: payload.address?.address,
            contactNumber: payload.contactNumber?.contactNumber,
            pan: payload.pan?.pan,
            gstin: payload.gstin?.gstin,
            creditDu: payload.creditDu?.creditDu,
            stockist: payload.stockist?.stockist,

        };
    }

    save = createEffect(() =>
        this.actions$.pipe(
            ofType(fromDistributorAction.save),
            tap((_) => Loading.pulse()),
            map((action) => {
                return this.buildSavePayload(action);
            }),
            switchMap((payload) =>
                this.distributorService.saveDistributor(payload).pipe(
                    map((res) => {
                        Loading.remove();
                        setTimeout(() => this.location.back(), 200);
                        return fromDistributorAction.saveSuccess();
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
            )
        )
    );

private buildSavePayload(action : any){
    const payload : components['schemas']['DistributorVo'] = {
        ...action.payload,
        distributorName: action.payload.distributorName,
        region: action.payload.region,
        address: action.payload.address,
        contactNumber: action.payload.contactNumber,
        pan: action.payload.pan,
        gstin: action.payload.gstin,
        creditDu : action.payload.creditDu,
        stockist : action.payload.stockist,
        pinCode : action.payload.pinCode
    }
    console.log('Original action.payload:', action.payload);
    console.log('Constructed payload:', payload);
    return payload;
    
}

clearfilters = createEffect(() => 
this.actions$.pipe(
    ofType(fromDistributorAction.clearFilters),
    map((_) =>
    fromDistributorAction.fetch({payload: {page :1, size:10}}))
))

}
