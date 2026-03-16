import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IDistributorState, IFilters } from "./distributor.state";

export const selectDistributorState = createFeatureSelector<IDistributorState>("distributor");

export const selectDistributorPaginted = createSelector(
    selectDistributorState,
    (state) => state.paginatedList
);

export const selectPaginatedData = createSelector (
    selectDistributorPaginted,
    (state) => state.data
);

export const selectSize = createSelector(
    selectDistributorPaginted,
    (state) => {state.size
    return state.size;
  
  });
  export const selectRecordCount = createSelector(selectDistributorPaginted, (state) => {
    return state.recordCount;
  });

  export const selectAppliedFilters = createSelector(
    selectDistributorPaginted,
    (state) => state.filters
  );

  export const selectFilterCount = createSelector(
    selectAppliedFilters,
    (state) =>
      Object.keys(state).filter(
        (_) =>
          _ !== "page" &&
          _ !== "size" &&
          state[_ as keyof IFilters]
      ).length
  );
 
