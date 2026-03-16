import { createReducer, on } from "@ngrx/store";
import { IProductState, ProductState } from "./product.state";
import { fromProductActions } from "./product.action";

export const ProductReducer = createReducer<IProductState>(
  ProductState,
  on(fromProductActions.loadProductSuccess, (state, action) => ({
    ...state,
    products: action.data,
  }))
);
