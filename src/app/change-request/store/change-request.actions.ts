import { createAction, props } from "@ngrx/store";
import { ChangeRequestAction } from "./change-request-actions.types";
import { IFilters } from "./change-request.state";
import { components } from "@ojb/shared";


export const fromChangeRequestAtions = {
    fetch: createAction(ChangeRequestAction.FETCH_CHANGE_REQUEST,props<{payload:IFilters}>()),
    fetchSuccess: createAction(
        ChangeRequestAction.FETCH_CHANGE_REQUEST_SUCCESS,
        props<{
          page: number;
          size: number;
          filters: IFilters;
          data: any[];
          recordCount: number;
        }>()
      ),

    changeStatus: createAction(
      ChangeRequestAction.CHANGE_STATUS,
      props<{payload:components["schemas"]["RequestManagementVo"]}>()
    ),
}