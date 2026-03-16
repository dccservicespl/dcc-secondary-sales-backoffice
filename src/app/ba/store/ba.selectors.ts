import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IBaState, IFilters } from "./ba.state";

export const selectBaFeatureState = createFeatureSelector<IBaState>("ba");

export const selectCurrentBa = createSelector(
  selectBaFeatureState,
  (state) => state.currentBa
);

export const selectBaPaginted = createSelector(
  selectBaFeatureState,
  (state) => state.paginatedList
);

export const selectPage = createSelector(
  selectBaPaginted,
  (state) => state.page
);
export const selectSize = createSelector(
  selectBaPaginted,
  (state) => state.size
);

export const selectPaginatedData = createSelector(
  selectBaPaginted,
  (state) => state.data
);

export const selectRecordCount = createSelector(selectBaPaginted, (state) => {
  console.log(state.recordCount);
  return state.recordCount;
});

export const selectAppliedFilters = createSelector(
  selectBaPaginted,
  (state) => state.filters
);

export const selectFilterCount = createSelector(
  selectAppliedFilters,
  (state) =>
    Object.keys(state).filter(
      (_) =>
        _ !== "page" &&
        _ !== "size" &&
        _ !== "formType" &&
        state[_ as keyof IFilters]
    ).length
);

export const selectCurrentOutletAssociation = createSelector(
  selectBaFeatureState,
  (state) => state.currentOutletAssociations
);
