import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IFilters, IStockEditState } from "./edit.state";

export const selectStockFeatureState =
  createFeatureSelector<IStockEditState>("stock-edit");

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

export const selectStockEntryLog = createSelector(
  selectCurrentStock,
  (state) => state?.stockEntryLogVo
);

export const selectLastLog = createSelector(selectStockEntryLog, (state) =>
  state && state?.length > 0 ? state[state.length - 1] : null
);

export const selectFilterCount = createSelector(
  selectAppliedFilters,
  (state) =>
    Object.keys(state).filter(
      (_) =>
        _ !== "page" &&
        _ !== "size" &&
        _ !== "stockStatus" &&
        state[_ as keyof IFilters]
    ).length
);
