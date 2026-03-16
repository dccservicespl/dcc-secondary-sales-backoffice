import { createAction, props } from "@ngrx/store";
import { components } from "@ojb/shared";
import { TargetActions } from "./target-actions.type";
import { IFilters } from "./target.state";

export const fromTargetActions = {
  search: createAction(
    TargetActions.FETCH_Target,
    props<{ payload: IFilters }>()
  ),
  searchSuccess: createAction(
    TargetActions.FETCH_CURRENT_Target_SUCCESS,
    props<{
      page: number;
      size: number;
      filters: IFilters;
      data: any[];
      recordCount: number;
    }>()
  ),
  paginate: createAction(
    TargetActions.PAGINATE,
    props<{ page: number; size: number }>()
  ),
  clearFilters: createAction(
    TargetActions.CLEAR_FILTERS,
    props<{ filters: IFilters }>()
  ),
  exportTarget: createAction(
    TargetActions.EXPORT_TARGET,
    props<{
      payload: {
        division: components["schemas"]["DropdownMasterVo"];
        duration: Date;
        zone: components["schemas"]["DropdownMasterVo"];
      };
    }>()
  ),

  exportedTarget: createAction(TargetActions.TARGET_EXPORTED),
  uploadTarget: createAction(
    TargetActions.UPLOAD_TARGET,
    props<{ file: File }>()
  ),
  uploadTargetSuccess: createAction(TargetActions.UPLOAD_TARGET_SUCCESS),
  syncTarget: createAction(TargetActions.SYNC_TARGETS),
  syncTargetSuccess: createAction(TargetActions.SYNC_TARGETS_SUCCESS),
};
