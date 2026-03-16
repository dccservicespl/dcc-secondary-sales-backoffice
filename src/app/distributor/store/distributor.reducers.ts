import { createReducer, on } from "@ngrx/store";
import { DistributorState, IDistributorState } from "./distributor.state";
import { fromDistributorAction } from "./distributor.actions";

export const DistributorReducer = createReducer<IDistributorState>(
    DistributorState,
    on(fromDistributorAction.fetchSuccess, (state,action) => ({
        ...state,
        paginatedList: {
            page: action.page,
            size: action.size,
            filters: action.filters,
            data: action.data,
            recordCount: action.recordCount,
          },
    })),
    on(fromDistributorAction.paginate, (state,action ) => ({
        ...state,
        paginatedList:{
            ...state.paginatedList,
            page: action.page,
            size: action.size,
        },
    
    })),
    on(fromDistributorAction.clearFilters, (state) => ({
        ...state,
        paginatedList: {
            page : 1,
            size : 10,
            data: [],
            filters : {
                distributorName: undefined,
                companyZone :undefined,
                userId : undefined,
                page :1,
                size : 10
            },
            recordCount :0,
        }
    }))
    
)