import { createReducer, on } from "@ngrx/store";
import { fromBaActions } from "./ba.actions";
import { BaState, IBaState } from "./ba.state";

export const BaReducer = createReducer<IBaState>(
  BaState,
  on(fromBaActions.fetchSuccess, (state, action) => ({
    ...state,
    paginatedList: {
      page: action.page,
      size: action.size,
      filters: action.filters,
      data: action.data,
      recordCount: action.recordCount,
    },
  })),
  on(fromBaActions.paginate, (state, action) => ({
    ...state,
    paginatedList: {
      ...state.paginatedList,
      page: action.page,
      size: action.size,
    },
  })),
  on(fromBaActions.fetchCurrentBaSuccess, (state, action) => ({
    ...state,
    currentBa: {
      ...action.data,
    },
  })),
  on(fromBaActions.clearFilters, (state) => ({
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
  on(fromBaActions.loadOutletAssociationsSuccess, (state, action) => ({
    ...state,
    currentOutletAssociations: action.data,
  })),
  on(fromBaActions.clearAssociationState, (state, action) => ({
    ...state,
    currentOutletAssociations: [],
  }))
);
