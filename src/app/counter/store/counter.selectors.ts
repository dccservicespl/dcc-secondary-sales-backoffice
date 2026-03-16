import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IFilters, IOutletState } from "./counter.state";

export const selectOutletFeatureState =
  createFeatureSelector<IOutletState>("outlet");

export const selectOutletPaginated = createSelector(
  selectOutletFeatureState,
  (state) => state.paginatedList
);

export const selectPage = createSelector(
  selectOutletPaginated,
  (state) => state.page
);
export const selectSize = createSelector(
  selectOutletPaginated,
  (state) => state.size
);

export const selectPaginatedData = createSelector(
  selectOutletPaginated,
  (state) => state.data
);

export const selectRecordCount = createSelector(
  selectOutletPaginated,
  (state) => {
    console.log(state.recordCount);
    return state.recordCount;
  }
);

export const selectAppliedFilters = createSelector(
  selectOutletPaginated,
  (state) => state.filters
);
export const selectOutletDetailsById = createSelector(
  selectOutletFeatureState,
  (state) => state.outletDetails
);
export const selectTypedOutlet = createSelector(
  selectOutletFeatureState,
  (state) => state._outletDetails // typed OutletVo
);
export const selectBeatNameList = createSelector(
  selectOutletFeatureState,
  (state) => state.allBeatList
);
export const selectFilterCount = createSelector(
  selectAppliedFilters,
  (state) =>
    Object.keys(state).filter(
      (_) =>
        _ !== "page" &&
        _ !== "size" &&
        _ !== "isActive" &&
        state[_ as keyof IFilters]
    ).length
);
