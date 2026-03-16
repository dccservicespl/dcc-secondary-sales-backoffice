import { createReducer, on } from "@ngrx/store";
import { fromActivityActions } from "./activity.actions";
import { UserActivityState } from "./activity.state";

export const ActivityReducer = createReducer(
  UserActivityState,
  on(fromActivityActions.fetchAllActivitySuccess, (state, action) => ({
    ...state,
    paginatedList: {
      page: action.page,
      size: action.size,
      filters: action.filters,
      data: action.data,
      recordCount: action.recordCount,
    },
  })),
  on(fromActivityActions.fetchUserActivitySuccess, (state, action) => ({
    ...state,
    currentActivity: action.data,
  })),
  on(fromActivityActions.clearFilters, (state) => ({
    ...state,
    paginatedList: {
      page: 1,
      size: 20,
      data: [],
      filters: {
        page: 1,
        size: 10,
      },
      recordCount: 0,
    },
  })),

);
