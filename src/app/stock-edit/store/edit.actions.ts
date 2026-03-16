import { createAction, props } from "@ngrx/store";
import { components } from "@ojb/shared";
import { EditActions } from "./edit-actions.types";
import { IFilters } from "./edit.state";
export const fromEditActions = {
  search: createAction(EditActions.SEARCH, props<{ payload: IFilters }>()),
  searchSuccess: createAction(
    EditActions.SEARCH_SUCCESS,
    props<{
      page: number;
      size: number;
      filters: IFilters;
      data: any[];
      recordCount: number;
    }>()
  ),
  paginate: createAction(
    EditActions.PAGINATE,
    props<{ page: number; size: number }>()
  ),
  clearFilters: createAction(
    EditActions.CLEAR_FILTERS,
    props<{ filters: IFilters }>()
  ),
  fetchCurrentStock: createAction(
    EditActions.FETCH_CURRENT_STOCK,
    props<{ id: string }>()
  ),
  fetchCurrentStockSuccess: createAction(
    EditActions.FETCH_CURRENT_STOCK_SUCCESS,
    props<{ data: components["schemas"]["StockEntryVo"] }>()
  ),
  downloadInvoice: createAction(
    EditActions.DOWNLOAD_INVOICE,
    props<{ stock: components["schemas"]["StockEntryVo"] }>()
  ),
  resetPurchaseListingStore: createAction(
    EditActions.RESET_PURCHASE_LISTING_STATE
  ),
  resetPurchaseDetailsStore: createAction(
    EditActions.RESET_PURCHASE_DETAILS_STATE
  ),
  updateStockStatus: createAction(
    EditActions.UPDATE_STOCK_STATUS,
    props<{ payload: components["schemas"]["StockApprovalInputVo"] }>()
  ),
  updateStockStatusSuccess: createAction(
    EditActions.UPDATE_STOCK_STATUS_SUCCESS
  ),
};
