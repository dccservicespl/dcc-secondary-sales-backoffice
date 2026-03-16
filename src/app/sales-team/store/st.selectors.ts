import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IFilters, IStState } from "./st.state";

export const selectStFeatureState = createFeatureSelector<IStState>("st");

export const selectCurrentSt = createSelector(
  selectStFeatureState,
  (state) => state.currentSt
);

export const selectStPaginted = createSelector(
  selectStFeatureState,
  (state) => state.paginatedList
);

export const selectPage = createSelector(
  selectStPaginted,
  (state) => state.page
);
export const selectSize = createSelector(
  selectStPaginted,
  (state) => state.size
);

export const selectPaginatedData = createSelector(
  selectStPaginted,
  (state) => state.data
);

export const selectRecordCount = createSelector(selectStPaginted, (state) => {
  console.log(state.recordCount);
  return state.recordCount;
});

export const selectAppliedFilters = createSelector(
  selectStPaginted,
  (state) => state.filters
);

export const selectFilterCount = createSelector(
  selectAppliedFilters,
  (state) =>
    Object.keys(state).filter(
      (_) =>
        _ !== "formType" &&
        _ !== "page" &&
        _ !== "size" &&
        state[_ as keyof IFilters]
    ).length
);
