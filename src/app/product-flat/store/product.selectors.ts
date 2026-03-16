import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IFilters, IProductState } from "./product.state";

export const selectProductFeatureState =
  createFeatureSelector<IProductState>("product");

export const selectCurrentProduct = createSelector(
  selectProductFeatureState,
  (state) => state.currentProduct
);

export const selectProductPaginted = createSelector(
  selectProductFeatureState,
  (state) => state.paginatedList
);

export const selectPage = createSelector(
  selectProductPaginted,
  (state) => state.page
);
export const selectSize = createSelector(
  selectProductPaginted,
  (state) => state.size
);

export const selectPaginatedData = createSelector(
  selectProductPaginted,
  (state) => state.data
);

export const selectRecordCount = createSelector(
  selectProductPaginted,
  (state) => {
    console.log(state.recordCount);
    return state.recordCount;
  }
);

export const selectAppliedFilters = createSelector(
  selectProductPaginted,
  (state) => state.filters
);

export const selectFilterCount = createSelector(
  selectAppliedFilters,
  (state) =>
    Object.keys(state).filter(
      (_) => _ !== "page" && _ !== "size" && state[_ as keyof IFilters]
    ).length
);
