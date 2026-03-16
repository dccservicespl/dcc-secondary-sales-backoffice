import { createReducer, on } from "@ngrx/store";
import { fromEditActions } from "./edit.actions";
import { IStockEditState, StockEditState } from "./edit.state";

export const StockEditReducer = createReducer<IStockEditState>(
  StockEditState,
  on(fromEditActions.searchSuccess, (state, action) => ({
    ...state,
    paginatedList: {
      page: action.page,
      size: action.size,
      filters: action.filters,
      data: action.data,
      recordCount: action.recordCount,
    },
  })),
  on(fromEditActions.paginate, (state, action) => ({
    ...state,
    paginatedList: {
      ...state.paginatedList,
      page: action.page,
      size: action.size,
    },
  })),
  //   on(fromEditActions.fetch, (state, action) => ({
  //     ...state,
  //     currentBa: {
  //       ...action.data,
  //       assotiateOutlet: action.data.assotiateOutletList,
  //     },
  //   })),
  on(fromEditActions.clearFilters, (state) => ({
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
  on(fromEditActions.fetchCurrentStockSuccess, (state, action) => ({
    ...state,
    currentStock: action.data,
  })),
  on(fromEditActions.resetPurchaseListingStore, (state, action) => ({
    ...state,
    paginatedList: StockEditState.paginatedList,
  }))
  //   on(fromEditActions.resetPurchaseListingStore, (state, action) => ({
  //     ...state,
  //     currentStock: StockEditState.currentStock,
  //   }))
);
