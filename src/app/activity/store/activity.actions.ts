import { createAction, props } from "@ngrx/store";
import { components } from "@ojb/shared";
import { ActivityActions } from "./activity-actions.types";
import { IExportFilter, IFilters } from "./activity.state";

export const fromActivityActions = {
  clearFilters: createAction(ActivityActions.CLEAR_FILTERS),
  fetchAllActivity: createAction(
    ActivityActions.FETCH_ALL_ACTIVITIES,
    props<{ payload: IFilters }>()
  ),
  fetchAllActivitySuccess: createAction(
    ActivityActions.FETCH_ALL_ACTIVITIES_SUCCESS,
    props<{
      page: number;
      size: number;
      filters: IFilters;
      data: any[];
      recordCount: number;
    }>()
  ),
  fetchUserActivity: createAction(
    ActivityActions.FETCH_USER_ACTIVITY,
    props<{ payload: components["schemas"]["UserActivitySearchInputVo"] }>()
  ),
  fetchUserActivitySuccess: createAction(
    ActivityActions.FETCH_USER_ACTIVITY_SUCCESS,
    props<{ data: components["schemas"]["UserActivityRegisterVo"][] }>()
  ),
  exportActivity: createAction(
    ActivityActions.EXPORT_ACTIVITY,
    props<{ payload: IExportFilter }>()
  ),
  exportActivitySuccess: createAction(ActivityActions.EXPORT_ACTIVITY_SUCCESS),
  exportActivityAttndnce: createAction(
    ActivityActions.EXPORT_ACTIVITY_ATTNDNCE,
    props<{ payload: IExportFilter }>()
  ),
  exportActivityAttndnceSuccess: createAction(
    ActivityActions.EXPORT_ACTIVITY_ATTNDNCE_SUCCESS
  ),
  fetchActiveInactiveCount: createAction(ActivityActions.FETCH_ACTIVE_INACTIVE_COUNT),
  fetchActiveInactiveCountSuccess: createAction(ActivityActions.FETCH_ACTIVE_INACTIVE_COUNT_SUCCESS),
};
