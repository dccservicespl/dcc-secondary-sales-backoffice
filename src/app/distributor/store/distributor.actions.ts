import { createAction, props } from "@ngrx/store";
import { DistributorActions } from "./distributor-actions.type";
import { IFilters } from "./distributor.state";
import { components } from "@ojb/shared";


export const fromDistributorAction = {
    fetch :  createAction(
        DistributorActions.FETCH_DISTRIBUTOR,
        props<{payload : IFilters}>()
    ),
    fetchSuccess: createAction(
        DistributorActions.FETCH_DISTRIBUTER_SUCCES,
        props<{
          page: number;
          size: number;
          filters: IFilters;
          data: any[];
          recordCount: number;
        }>()
      ),

      paginate: createAction(
        DistributorActions.PAGINATE,
        props<{page: number; size: number}>()
    ),
    save :createAction(
      DistributorActions.SAVE,
      props<{payload: components['schemas']["DistributorVo"]}>()
    ),
    saveSuccess: createAction(DistributorActions.SAVE_SUCCESS),

    clearFilters  : createAction(DistributorActions.CLEAR_FILTERS),
}