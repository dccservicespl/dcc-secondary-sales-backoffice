import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ITargetState } from "./target.state";

export const selectOutletFeatureState =
  createFeatureSelector<ITargetState>("target");

export const selectTargetPaginated = createSelector(
  selectOutletFeatureState,
  (state) => state.paginatedList
);

export const selectPage = createSelector(
  selectTargetPaginated,
  (state) => state.page
);
export const selectSize = createSelector(
  selectTargetPaginated,
  (state) => state.size
);

export const selectPaginatedData = createSelector(
  selectTargetPaginated,
  (state) => state.data
);

export const selectRecordCount = createSelector(
  selectTargetPaginated,
  (state) => {
    console.log(state.recordCount);
    return state.recordCount;
  }
);

export const selectAppliedFilters = createSelector(
  selectTargetPaginated,
  (state) => state.filters
);

export const selectFilterCount = createSelector(
  selectAppliedFilters,
  (state) =>
    Object.keys(state).filter((_) => _ !== "page" && _ !== "size").length
);
