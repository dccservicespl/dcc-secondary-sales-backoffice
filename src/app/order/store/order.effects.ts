import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Action, Store } from "@ngrx/store";
import { fromOrderAction } from "./order.action";
import { catchError, EMPTY, map, switchMap, tap, withLatestFrom } from "rxjs";
import { Loading } from "notiflix";
import { IFilters } from "./order.state";
import { log } from "console";
import { OrderService } from "./order.service";
import { components, fromRootActions } from "@ojb/shared";
import { Component, Injectable } from "@angular/core";
import * as moment from "moment";
import { selectOrderPaginated } from "./order.selectors";


@Injectable()
export class OrderEffects{

    constructor(private action:Actions,private store: Store,
        private orderService: OrderService
    ){}


    fetch=createEffect(()=>
        this.action.pipe(
            ofType(fromOrderAction.fetch),
            withLatestFrom(this.store.select(selectOrderPaginated)),
            tap(()=>Loading.pulse()),
            map(([action,orderPaginated])=>{
                const{data, ...rest}=orderPaginated;
                const payload: IFilters = {
                    beat:action.payload.beat !==undefined ? action.payload.beat : rest.filter.beat,
                    user:action.payload.user !== undefined ? action.payload.user : rest.filter.user,
                    outlet: action.payload.outlet !== undefined
                    ? action.payload.outlet
                    : rest.filter.outlet,
                    page:action.payload.page ? action.payload.page : rest.page,
                    size:action.payload.size ? action.payload.size : rest.size,

                };
                console.log("Order Payload", payload);
                return payload;
            }),
            switchMap((payload)=>
                this.orderService.searchOrder(this.buildPayload(payload)).pipe(
                    map((res) => {
                        Loading.remove();
                        return fromOrderAction.fetchSuccess({
                            page:Number(payload.page),
                            size:Number(payload.size),
                            filters:{
                                ...payload,
                            },
                            data:res.data,
                            recordCount:res.recordCount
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
        payload:IFilters
    ):components["schemas"]["OrderInputVo"]{
        let fromDate = undefined;
        let toDate = undefined;

        if (payload.rqstDate) {
            fromDate = payload.rqstDate[0];
            toDate = payload.rqstDate[1] ? payload.rqstDate[1] : fromDate;
        }
        return {
            ...payload,
            soId: payload.user?.id,
            outletId: payload.outlet?.id,
            fromDate: fromDate ? moment(fromDate).format("yy-MM-DD") : undefined,
            toDate: toDate ? moment(toDate).format("yy-MM-DD") : undefined,
          };


    };


    fetchCurrentOrder = createEffect(()=>
        this.action.pipe(
          ofType(fromOrderAction.fetchCurrentOrder),
          switchMap((action)=>
          this.orderService.fetchById(Number(action.id)).pipe(
            map((res) =>
            fromOrderAction.fetchCurrentOrderSuccess({
              data:res.data,
            })
            ),
            catchError((err)=>{
                fromRootActions.errorOccured({
                    message: err.message,
                    msgBoxKey: "root-msg-box",
                  });
                  return EMPTY;
            })
          ))
        )
      );


}