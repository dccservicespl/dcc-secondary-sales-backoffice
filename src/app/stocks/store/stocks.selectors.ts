import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IFilters, IStockState } from "./stocks.state";

export const selectStockFeatureState =
  createFeatureSelector<IStockState>("stocks");

export const selectCurrentStock = createSelector(
  selectStockFeatureState,
  (state) => state.currentStock
);

export const selectStockPaginated = createSelector(
  selectStockFeatureState,
  (state) => state.paginatedList
);

export const selectPage = createSelector(
  selectStockPaginated,
  (state) => state.page
);
export const selectSize = createSelector(
  selectStockPaginated,
  (state) => state.size
);

export const selectPaginatedData = createSelector(
  selectStockPaginated,
  (state) => state.data
);

export const selectRecordCount = createSelector(
  selectStockPaginated,
  (state) => {
    console.log(state.recordCount);
    return state.recordCount;
  }
);

export const selectAppliedFilters = createSelector(
  selectStockPaginated,
  (state) => state.filters
);

export const selectOutletStock = createSelector(
  selectStockFeatureState,
  (state) => state.OutletStockList.data
);

export const selectFilterCount = createSelector(
  selectAppliedFilters,
  (state) =>
    Object.keys(state).filter(
      (_) =>
        _ !== "page" &&
        _ !== "size" &&
        _ !== "activityType" &&
        _ !== "stockStatus" &&
        state[_ as keyof IFilters]
    ).length
);

export const selectStocksTransferred = createSelector(
  selectStockFeatureState,
  (state) => state.stocksTransferred
);
