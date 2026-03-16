import { createReducer, on } from "@ngrx/store";
import { IOrderState, OrderState } from "./order.state";
import { fromOrderAction } from "./order.action";

export const OrderReducer = createReducer<IOrderState>(
    OrderState,
    on(fromOrderAction.fetchSuccess, (state, action) => ({
      ...state,
      paginatedList: {
        page: action.page,
        size: action.size,
        filter: action.filters,
        data: action.data,
        recordCount: action.recordCount,
      },
    })),
    on(fromOrderAction.fetchCurrentOrderSuccess, (state, action) => ({
        ...state,
        currentOrder: action.data,
      })),
    // on(fromOrderAction.paginate, (state, action) => ({
    //     ...state,
    //     paginatedList: {
    //       ...state.paginatedList,
    //       page: action.page,
    //       size: action.size,
    //     },
    //   })),
)