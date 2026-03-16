import { createAction, props } from "@ngrx/store";
import { beatActions } from "./BeatActions.types";
import { IFilters } from "./beat.state";
import { components } from "@ojb/shared";


export const formBeatnameAction = {
    saveBeatName: createAction(
        beatActions.SAVE_BEAT_NAME,
        props<{payload:components["schemas"]["CreateBeatInputDto"] }>()
    ),
    saveSuccess: createAction(beatActions.SAVE_SUCCESS),
    fetch: createAction(
        beatActions.FETCH_BEATNAME,
        props<{ payload: IFilters }>()
    ),
    fetchSuccess: createAction(
        beatActions.FETCH_BEATNAME_SUCCES,
        props<{
            page: number;
            size: number;
            filters: IFilters;
            data: any[];
            recordCount: number;
        }>()
    ),

    paginate: createAction(
        beatActions.PAGINATE,
        props<{page: number; size: number}>()
    ),

    toggleState: createAction(
        beatActions.TOGGLE_STATE,
        props<{payload: components["schemas"]["BeatName"]}>()
    ),

    findBeatNameById : createAction(
        beatActions. FIND_BEAT_NAME_BY_ID,
        props<{id : string}>()
    ),

    findBeatNameByIdSuccess:createAction(
        beatActions.FIND_OUTLET_BY_ID_SUCCESS,
        props<{data: any}>()
      ),

      clearFilters  : createAction(beatActions.CLEAR_FILTERS),

}