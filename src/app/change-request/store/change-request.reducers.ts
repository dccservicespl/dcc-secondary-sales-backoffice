import { createReducer, on } from "@ngrx/store";
import { ChangeRequestState, IChangeRequest } from "./change-request.state";
import { fromChangeRequestAtions } from "./change-request.actions";

export const ChangeRequestReducer = createReducer<IChangeRequest>(
    ChangeRequestState,
    on(fromChangeRequestAtions.fetchSuccess,(state,action) => ({
        ...state,
        paginatedList:{
            page: action.page,
            size: action.size,
            filters: action.filters,
            data: action.data,
            recordCount: action.recordCount,
        },
    })),
    // on(fromBaActions.paginate, (state, action) => ({
    //     ...state,
    //     paginatedList: {
    //       ...state.paginatedList,
    //       page: action.page,
    //       size: action.size,
    //     },
    //   })),
)