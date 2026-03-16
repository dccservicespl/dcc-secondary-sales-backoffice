import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IStockState } from "src/app/stocks/store/stocks.state";
import { IFilters, IOrderState } from "./order.state";


export const selectOrderFeatureState =
  createFeatureSelector<IOrderState>('order');

  export const selectCurrentOrder = createSelector(
    selectOrderFeatureState,
    (state) => state.currentOrder
  );

  export const selectOrderPaginated = createSelector(
    selectOrderFeatureState,
    (state) => state.paginatedList
  );

  export const selectPaginatedData = createSelector(
    selectOrderPaginated,
    (state) => state.data
  );
  export const selectSize = createSelector(
    selectOrderPaginated,
    (state) => state.size
  );

  export const selectRecordCount = createSelector(
    selectOrderPaginated,
    (state) => {
      console.log(state.recordCount);
      return state.recordCount;
    }
  );

  export const selectAppliedFilters = createSelector(
    selectOrderPaginated,
    (state) => state.filter
  );

  export const selectFilterCount = createSelector(
    selectAppliedFilters,
    (state) =>
      Object.keys(state).filter(
        (_) =>
          _ !== "page" &&
          _ !== "size" &&
          state[_ as keyof IFilters]
      ).length
  );