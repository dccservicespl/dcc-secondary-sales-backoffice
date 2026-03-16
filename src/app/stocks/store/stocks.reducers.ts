import { createReducer, on } from "@ngrx/store";
import { fromStockActions } from "./stocks.action";
import { IStockState, StockState } from "./stocks.state";

export const StockReducer = createReducer<IStockState>(
  StockState,
  on(fromStockActions.searchSuccess, (state, action) => ({
    ...state,
    paginatedList: {
      page: action.page,
      size: action.size,
      filters: action.filters,
      data: action.data,
      recordCount: action.recordCount,
    },
  })),
  on(fromStockActions.paginate, (state, action) => ({
    ...state,
    paginatedList: {
      ...state.paginatedList,
      page: action.page,
      size: action.size,
    },
  })),
  //   on(fromStockActions.fetch, (state, action) => ({
  //     ...state,
  //     currentBa: {
  //       ...action.data,
  //       assotiateOutlet: action.data.assotiateOutletList,
  //     },
  //   })),
  on(fromStockActions.clearFilters, (state) => ({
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
  on(fromStockActions.fetchCurrentStockSuccess, (state, action) => ({
    ...state,
    currentStock: action.data,
  })),
  on(fromStockActions.resetPurchaseListingStore, (state, action) => ({
    ...state,
    paginatedList: StockState.paginatedList,
  })),
  on(fromStockActions.resetPurchaseListingStore, (state, action) => ({
    ...state,
    currentStock: StockState.currentStock,
  })),
  on(fromStockActions.fetchOutletStockSuccess, (state, action) => ({
    ...state,
    OutletStockList: {
      data: action.data,
      recordCount: action.recordCount,
    },
  })),
  on(fromStockActions.resetOutletStockListingStore, (state, action) => ({
    ...state,
    paginatedList: StockState.paginatedList,
  })),
  on(fromStockActions.resetOutletStockListingStore, (state, action) => ({
    ...state,
    OutletStockList: StockState.OutletStockList,
  })),
  on(fromStockActions.stocksTransferred, (state, action) => ({
    ...state,
    stocksTransferred: action.state,
  }))
);
