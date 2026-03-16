import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IChangeRequest } from "./change-request.state";

export const selectChangeRequestState = createFeatureSelector<IChangeRequest>("changeRequest");

export const selectChangeRequestPaginted = createSelector(
    selectChangeRequestState,
    (state) => state.paginatedList
  );
  export const selectPage = createSelector(
    selectChangeRequestPaginted,
    (state) => state.page
  );
  export const selectSize = createSelector(
    selectChangeRequestPaginted,
    (state) => state.size
  );
  export const selectPaginatedData = createSelector(
    selectChangeRequestPaginted,
    (state) => state.data
  );

  export const selectRecordCount = createSelector(selectChangeRequestPaginted, (state) => {
    console.log(state.recordCount);
    return state.recordCount;
  });

  export const selectAppliedFilters = createSelector(
    selectChangeRequestPaginted,
    (state) => state.filters
  );
  