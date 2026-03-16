import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IBeatState, IFilters } from "./beat.state";


export const selectBeatNameFeatureState =
  createFeatureSelector<IBeatState>("beatName");

  export const selectBeatNamePaginted = createSelector(
    selectBeatNameFeatureState,
    (state) => state.paginatedList
  );
  
export const selectPaginatedData = createSelector(
    selectBeatNamePaginted,
    (state) => state.data
  );
  export const selectRecordCount = createSelector(selectBeatNamePaginted, (state) => {
    console.log("total record------->",state.recordCount);
    return state.recordCount;
  });
  export const selectSize = createSelector(
    selectBeatNamePaginted,
    (state) => {state.size
    console.log("size-------->",state.size);
    return state.size;
  
  });

  export const selectAppliedFilters = createSelector(
    selectBeatNamePaginted,
    (state) => state.filters
  );
  export const selectBeatDetailsById=createSelector(
    selectBeatNameFeatureState,
    (state)=>state.beatDetails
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