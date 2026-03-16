import { createAction, props } from "@ngrx/store";
import { beatActions } from "src/app/beat-name/store/BeatActions.types";
import { TourPlanAction } from "./tourPlan-action.types";
import { IFilters } from "./tourPlan.state";
import { create } from "lodash";
import { components } from "@ojb/shared";

export const fromTourPlanAction = {
  fetch: createAction(
    TourPlanAction.FETCH_TOURPLAN,
    props<{ payload: IFilters }>()
  ),
  fetchSuccess: createAction(
    TourPlanAction.FETCH_TOURPLAN_SUCCESS,
    props<{
      page: number;
      size: number;
      filters: IFilters;
      data: any[];
      recordCount: number;
    }>()
  ),
  paginate: createAction(
    TourPlanAction.PAGINATE,
    props<{page:number;size:number}>()
  ),
  fetchtourPlanById : createAction(
    TourPlanAction.FIND_TOUR_PLAN_BY_ID,
    props<{id:string}>()
  ),
  fetchTourPlanByIdSuccess: createAction(
    TourPlanAction.FIND_TOUR_PLAN_BY_ID_SUCCESS,
    props<{data:any}>()
  ),
  updateTourPlanStatus: createAction(
    TourPlanAction.UPDATE_TOURPLAN_STATUS,
    props<{ payload: components["schemas"]["TourPlanApprovalVo"] }>()
  ),

  updateTourPlanStatusSuccess: createAction(
    TourPlanAction.UPDATE_TOURPLAN_STATUS_SUCCESS
  ),
  saveTotalDay:createAction(
    TourPlanAction.SAVE_TOTAL_DAYS,
    props<{payload:components["schemas"]["TourPlanDaysMst"]}>()
  ),
  saveSuccess: createAction(TourPlanAction.SAVE_SUCCESS),

  fetchTourPlanDays: createAction(TourPlanAction.FETCH_TOURPLAN_DAYS),
  fetchTourPlanDaysSuccess: createAction(
    TourPlanAction.FETCH_TOURPLAN_DAYS_SUCCESS,
    props<{ data: components["schemas"]["TourPlanDaysMst"][] }>()
  ),
  
  toggleState: createAction(
    TourPlanAction.TOGGLE_STATE,
    props<{ payload: components["schemas"]["TourPlaneDaysVo"] }>()
  ),
  toggleStateSuccess: createAction(TourPlanAction.TOGGLE_STATE_SUCCESS),

  deleteTourPlanDay: createAction(
    TourPlanAction.DELETE_TOURPLAN_DAYS_BY_ID,
    props<{ id: number }>()
  ),
  
  deleteTourPlanDaySuccess: createAction(
    TourPlanAction.DELETE_TOURPLAN_DAYS_BY_ID_SUCCESS,
    props<{ id: any }>()
  ),

  clearFilters  : createAction(TourPlanAction.CLEAR_FILTERS),
};
