import { createAction, props } from "@ngrx/store";
import { components } from "@ojb/shared";
import { StockActions } from "./stocks-actions.types";
import { IFilters } from "./stocks.state";

export const fromStockActions = {
  search: createAction(StockActions.SEARCH, props<{ payload: IFilters }>()),
  searchSuccess: createAction(
    StockActions.SEARCH_SUCCESS,
    props<{
      page: number;
      size: number;
      filters: IFilters;
      data: any[];
      recordCount: number;
    }>()
  ),

  fetchoutletStock: createAction(
    StockActions.FETCH_CURRENT_STOCK,
    props<{ payload: any }>()
  ),

  fetchOutletStockSuccess: createAction(
    StockActions.FETCH_ALL_OUTLET_STOCK_SUCCESS,
    props<{ data: any; recordCount: number }>()
  ),

  paginate: createAction(
    StockActions.PAGINATE,
    props<{ page: number; size: number }>()
  ),
  clearFilters: createAction(
    StockActions.CLEAR_FILTERS,
    props<{ filters: IFilters }>()
  ),
  fetchCurrentStock: createAction(
    StockActions.FETCH_CURRENT_STOCK,
    props<{ id: string }>()
  ),
  fetchCurrentStockSuccess: createAction(
    StockActions.FETCH_CURRENT_STOCK_SUCCESS,
    props<{ data: components["schemas"]["StockEntryVo"] }>()
  ),
  downloadInvoice: createAction(
    StockActions.DOWNLOAD_INVOICE,
    props<{ stock: components["schemas"]["StockEntryVo"] }>()
  ),
  resetPurchaseListingStore: createAction(
    StockActions.RESET_PURCHASE_LISTING_STATE
  ),
  resetPurchaseDetailsStore: createAction(
    StockActions.RESET_PURCHASE_DETAILS_STATE
  ),
  resetOutletStockListingStore: createAction(
    StockActions.RESET_OUTLETSTOCK_LISTING_STATE
  ),
  export: createAction(StockActions.EXPORT_PURCHAS, props<{ payload: any }>()),
  purchasExportSuccess: createAction(StockActions.EXPORT_PURCHAS_SUCCESS),
  exportSales: createAction(
    StockActions.EXPORT_SALES,
    props<{ payload: any }>()
  ),
  exportSalesSuccess: createAction(StockActions.EXPORT_SALES_SUCCESS),
  refreshStocks: createAction(
    StockActions.REFRESH_STOCKS,
    props<{ yearMonth: string }>()
  ),
  checkStockTransferred: createAction(
    StockActions.CHECK_STOCK_TRANSFERRED,
    props<{ yearMonth: string }>()
  ),
  stocksTransferred: createAction(
    StockActions.STOCKS_TRANSFERRED,
    props<{ state: boolean }>()
  ),
};
