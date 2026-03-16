import { createAction, props } from "@ngrx/store";
import { components } from "@ojb/shared";
import { PurchaseActions } from "./purchase-actions.types";

export const fromPurchaseActions = {
  search: createAction(
    PurchaseActions.SEARCH,
    props<{ payload: components["schemas"]["StockSearchInputVo"] }>()
  ),
};
