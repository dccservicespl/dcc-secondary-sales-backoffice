import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IBeatChangeState, IFilters } from "./beat-change.state";

export const selectBeatChangeState = 
createFeatureSelector<IBeatChangeState>('beatChange');

export const selectBeatChangePaginated = createSelector(
    selectBeatChangeState,
    (state) => state.paginatedList
);

export const selectPage = createSelector(
  selectBeatChangePaginated,
  (state) => state.page
);

export const selectSize = createSelector(
    selectBeatChangePaginated,
    (state) => state.size
);

export const selectPaginatedData = createSelector(
  selectBeatChangePaginated,
  (state) => state.data
);

export const selectRecordCount = createSelector(selectBeatChangePaginated, (state) => {
  console.log(state.recordCount);
  return state.recordCount;
});

export const selectAppliedFilters = createSelector(
  selectBeatChangePaginated,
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

//beat chnage request view page
export const selectCurrentBeatRequest = createSelector(
  selectBeatChangeState,
  (state) => state.currentBeatChangeReq
);





