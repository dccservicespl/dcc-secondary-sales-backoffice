import { createReducer, on } from "@ngrx/store";
import { createReadStream } from "fs";
import { BeatState, IBeatState } from "./beat.state";
import { formBeatnameAction } from "./beat.actions";
import { Action } from "rxjs/internal/scheduler/Action";
import { beatActions } from "./BeatActions.types";

export const BeatReducer = createReducer<IBeatState>(
BeatState,
on(formBeatnameAction.fetchSuccess,(state, action) => ({
    ...state,
    paginatedList: {
        page:  action.page,
        size: action.size,
        filters: action.filters,
        data: action.data,
        recordCount: action.recordCount,
    },
})),
on(formBeatnameAction.paginate, (state,action ) => ({
    ...state,
    paginatedList:{
        ...state.paginatedList,
        page: action.page,
        size: action.size,
    },

})),

on(formBeatnameAction.findBeatNameByIdSuccess , (state, action) => ({
    ...state,
   beatDetails:{
       data:action.data
      }
  })),

  on(formBeatnameAction.clearFilters, (state) => ({
    ...state,
    paginatedList: {
        page : 1,
        size : 10,
        data: [],
        filters : {
            beatName:undefined,
            page: 1,
            size:10
        
        },
        recordCount :0,
    }
}))
);