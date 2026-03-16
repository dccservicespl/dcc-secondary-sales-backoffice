import { createReducer, on } from "@ngrx/store";
import { fromStActions } from "./st.action";
import { IStState, StState } from "./st.state";

export const StReducer = createReducer<IStState>(
  StState,
  on(fromStActions.fetchSuccess, (state, action) => ({
    ...state,
    paginatedList: {
      page: action.page,
      size: action.size,
      filters: action.filters,
      data: action.data,
      recordCount: action.recordCount,
    },
  })),
  on(fromStActions.paginate, (state, action) => ({
    ...state,
    paginatedList: {
      ...state.paginatedList,
      page: action.page,
      size: action.size,
    },
  })),
  on(fromStActions.fetchCurrentStSuccess, (state, action) => ({
    ...state,
    currentSt: {
      ...action.data,
    },
  })),
  on(fromStActions.clearFilters, (state) => ({
    ...state,
    paginatedList: {
      page: 1,
      size: 10,
      data: [],
      filters: {
        formType: undefined,
        fullName: undefined,
        outlet: undefined,
        username: undefined,
        userType: undefined,
        companyZone: undefined,
        page: 1,
        size: 10,
      },
      recordCount: 0,
    },
  }))
);
