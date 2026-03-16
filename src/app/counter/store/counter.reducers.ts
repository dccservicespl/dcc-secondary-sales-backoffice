import { createReducer, on } from "@ngrx/store";
import { fromOutletActions } from "./counter.actions";
import { IOutletState, InitialCounterState } from "./counter.state";

export const CounterReducer = createReducer<IOutletState>(
  InitialCounterState,
  on(fromOutletActions.searchSuccess, (state, action) => ({
    ...state,
    paginatedList: {
      page: action.page,
      size: action.size,
      filters: action.filters,
      data: action.data,
      recordCount: action.recordCount,
    },
  })),
  on(fromOutletActions.paginate, (state, action) => ({
    ...state,
    paginatedList: {
      ...state.paginatedList,
      page: action.page,
      size: action.size,
    },
  })),
  //   on(fromOutletActions.fetch, (state, action) => ({
  //     ...state,
  //     currentBa: {
  //       ...action.data,
  //       assotiateOutlet: action.data.assotiateOutletList,
  //     },
  //   })),
  on(fromOutletActions.clearFilters, (state) => ({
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
  })),

  on(fromOutletActions.findOutletByIdSuccess, (state, action) => ({
    ...state,
    outletDetails: {
      data: action.data,
    },
    _outletDetails: {
      ...action.data,
    },
  })),
  // on(fromOutletActions.findOutletByIdSuccess, (state, action) => ({
  //   ...state,
  //   outletDetails: {
  //     ...action.data,
  //   },
  // })),

  on(fromOutletActions.FetchAllBeatNameSuccess, (state, action) => ({
    ...state,
    allBeatList: {
      data: action.data,
    },
  }))
);
