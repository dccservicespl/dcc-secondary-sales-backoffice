import { createAction, props } from "@ngrx/store";
import { OrderAction } from "./order-action.types";
import { IFilters } from "./order.state";
import { components } from "@ojb/shared";


export const fromOrderAction={
    fetch: createAction(
        OrderAction.FETCH_ORDER,
        props<{ payload: IFilters }>()
      ),

      fetchSuccess: createAction(
        OrderAction.FETCH_ORDER_SUCCESS,
        props<{
          page: number;
          size: number;
          filters: IFilters;
          data: any[];
          recordCount: number;
        }>()
      ),

      fetchCurrentOrder: createAction(
        OrderAction.FETCH_CURRENT_ORDER,
        props<{ id: string }>()
      ),
      fetchCurrentOrderSuccess: createAction(
        OrderAction.FETCH_CURRENT_ORDER_SUCCESS,
        props<{ data: components["schemas"]["OrderVo"] }>()
      ),
}