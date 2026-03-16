import { createAction, props } from "@ngrx/store";
import { enumProductActions } from "./product-action.type";

export const fromProductActions = {
  loadProduct: createAction(enumProductActions.LOAD),
  loadProductSuccess: createAction(
    enumProductActions.LOAD_SUCCESS,
    props<{ data: any[] }>()
  ),
  setCurrentCategory: createAction(
    enumProductActions.SET_CURRENT_CATEGORY,
    props<{ catId: string }>()
  ),
};
