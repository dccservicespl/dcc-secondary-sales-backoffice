import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IFilters, IUserActivity } from "./activity.state";

export const selectActivityFeatureState =
  createFeatureSelector<IUserActivity>("activity");

export const selectActivityPaginated = createSelector(
  selectActivityFeatureState,
  (state) => state.paginatedList
);

export const selectPaginatedData = createSelector(
  selectActivityPaginated,
  (state) => state.data
);

export const selectRecordCount = createSelector(
  selectActivityPaginated,
  (state) => {
    return state.recordCount;
  }
);

export const selectAppliedFilters = createSelector(
  selectActivityPaginated,
  (state) => state.filters
);

export const selectFilterCount = createSelector(
  selectAppliedFilters,
  (state) =>
    Object.keys(state).filter(
      (_) => _ !== "page" && _ !== "size" && state[_ as keyof IFilters]
    ).length
);

export const selectPage = createSelector(
  selectActivityPaginated,
  (state) => state.page
);
export const selectSize = createSelector(
  selectActivityPaginated,
  (state) => state.size
);

export const selectCurrentActivities = createSelector(
  selectActivityFeatureState,
  (state) => state.currentActivity
);
