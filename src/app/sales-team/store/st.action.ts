import { createAction, props } from "@ngrx/store";
import { components } from "@ojb/shared";
import { StActions } from "./st-actions.types";
import { IFilters } from "./st.state";

export const fromStActions = {
  save: createAction(
    StActions.SAVE,
    props<{ payload: components["schemas"]["UserDetailsVo"] }>()
  ),
  saveSuccess: createAction(StActions.SAVE_SUCCESS),
  fetch: createAction(StActions.FETCH_ST, props<{ payload: IFilters }>()),
  fetchSuccess: createAction(
    StActions.FETCH_ST_SUCCES,
    props<{
      page: number;
      size: number;
      filters: IFilters;
      data: any[];
      recordCount: number;
    }>()
  ),
  fetchCurrentSt: createAction(
    StActions.FETCH_CURRENT_ST,
    props<{ id: string }>()
  ),
  fetchCurrentStSuccess: createAction(
    StActions.FETCH_CURRENT_ST_SUCCESS,
    props<{ data: components["schemas"]["UserDetailsVo"] }>()
  ),
  paginate: createAction(
    StActions.PAGINATE,
    props<{ page: number; size: number }>()
  ),
  clearFilters: createAction(StActions.CLEAR_FILTERS),
  toggleUserState: createAction(
    StActions.TOGGLE_USER_STATUS,
      props<{ payload: components["schemas"]["ProductInputVo"] }>()
    ),
  releaseSt: createAction(
    StActions.ST_RELEASE,
      props<{ payload: components["schemas"]["BAReleaseInputVo"] }>()
  ),
   StLeave: createAction(StActions.RELEASE_ST),
};
