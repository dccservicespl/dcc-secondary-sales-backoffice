import { createAction, props } from "@ngrx/store";
import { BeatChangeAction } from "./beat-change-action.types";
import { IFilters } from "./beat-change.state";
import { components } from "@ojb/shared";

export const fromBeatChangeAction = {
  fetch: createAction(
    BeatChangeAction.FETCH_BEATCHANGE,
    props<{ payload: IFilters }>()
  ),

  fetchSuccess: createAction(
    BeatChangeAction.FETCH_BEATCHANGE_SUCCESS,
    props<{
      page: number;
      size: number;
      filters: IFilters;
      data: any[];
      recordCount: number;
    }>()
  ),

  paginate: createAction(
    BeatChangeAction.PAGINATE,
    props<{ page: number; size: number }>()
  ),

  clearFilters: createAction(BeatChangeAction.CLEAR_FILTERS),

  //now starting request view page
  fetchCurrentBeatChange: createAction(
    BeatChangeAction.FIND_BEATCHANGE_BY_ID,
    props<{ id: string }>()
  ),

  fetchCurrentBeatChangeSuccess: createAction(
    BeatChangeAction.FIND__BEATCHANGE_BY_ID_SUCCESS,
    props<{ data: components["schemas"]["BeatChangeReqVo"] }>()
  ),

  updateBeatChangeStatus: createAction(
    BeatChangeAction.UPDATE_BEATCHANGE_REQUEST,
    props<{ payload: components["schemas"]["BeatChangeReqApproval"] }>()
  ),
  updateBeatChangeStatusSuccess: createAction(
    BeatChangeAction.UPDATE_BEATCHANGE_REQUEST_SUCCESS
  ),

  resetBeatChangeRequestDetailsStore: createAction(
    BeatChangeAction.RESET_BEATCHANGE_REQUEST_DETAILS_STATE
  ),
};
