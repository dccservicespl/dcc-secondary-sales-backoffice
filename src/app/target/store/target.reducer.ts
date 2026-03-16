import { createReducer, on } from "@ngrx/store";
import { fromTargetActions } from "./target.actions";
import { ITargetState, InitialTargetState } from "./target.state";

export const TargetReducer = createReducer<ITargetState>(
  InitialTargetState,
  on(fromTargetActions.searchSuccess, (state, action) => ({
    ...state,
    paginatedList: {
      page: action.page,
      size: action.size,
      filters: action.filters,
      data: action.data,
      recordCount: action.recordCount,
    },
  })),
  on(fromTargetActions.paginate, (state, action) => ({
    ...state,
    paginatedList: {
      ...state.paginatedList,
      page: action.page,
      size: action.size,
    },
  })),

  on(fromTargetActions.clearFilters, (state) => ({
    ...state,
    paginatedList: {
      page: 1,
      size: 10,
      data: [],
      filters: {
        page: 1,
        size: 10,
      },
      recordCount: 0,
    },
  }))
);
