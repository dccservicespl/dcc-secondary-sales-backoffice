import { createReducer, on } from "@ngrx/store";
import { fromBeatChangeAction } from "./beat-change.action";
import { IBeatChangeState, BeatChangeState} from "./beat-change.state";

export const BeatChangeReducer = createReducer<IBeatChangeState>(
    BeatChangeState,
    on(fromBeatChangeAction.fetchSuccess, (state, action) => ({
        ...state,
        paginatedList: {
            page: action.page,
            size: action.size,
            filters: action.filters,
            data: action.data,
            recordCount: action.recordCount,
        },
    })),


    on(fromBeatChangeAction.paginate, (state, action) => ({
        ...state,
        paginatedList: {
            ...state.paginatedList,
            page: action.page,
            size: action.size,
        },
    })),


    on(fromBeatChangeAction.clearFilters, (state) => ({
        ...state,
        paginatedList: {
          page: 1,
          size: 10,
          data: [],
          filters: {
            // formType: undefined,
            // fullName: undefined,
            // outlet: undefined,
            // username: undefined,
            // userType: undefined,
            // companyZone: undefined,
            page: 1,
            size: 10,
          },
          recordCount: 0,
        },
      })),

  on(fromBeatChangeAction.fetchCurrentBeatChangeSuccess, (state, action) => ({
    ...state,
    currentBeatChangeReq: action.data,
  })),

)