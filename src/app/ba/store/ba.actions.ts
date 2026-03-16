import { createAction, props } from "@ngrx/store";
import { components } from "@ojb/shared";
import { BaActions } from "./ba-actions.types";
import { IFilters } from "./ba.state";

export const fromBaActions = {
  save: createAction(
    BaActions.SAVE,
    props<{ payload: components["schemas"]["UserDetailsVo"] }>()
  ),
  saveSuccess: createAction(BaActions.SAVE_SUCCESS),

  fetch: createAction(BaActions.FETCH_BA, props<{ payload: IFilters }>()),
  fetchSuccess: createAction(
    BaActions.FETCH_BA_SUCCES,
    props<{
      page: number;
      size: number;
      filters: IFilters;
      data: any[];
      recordCount: number;
    }>()
  ),
  fetchCurrentBa: createAction(
    BaActions.FETCH_CURRENT_BA,
    props<{ id: string }>()
  ),
  fetchCurrentBaSuccess: createAction(
    BaActions.FETCH_CURRENT_BA_SUCCESS,
    props<{ data: components["schemas"]["UserDetailsVo"] }>()
  ),
  paginate: createAction(
    BaActions.PAGINATE,
    props<{ page: number; size: number }>()
  ),
  clearFilters: createAction(BaActions.CLEAR_FILTERS),
  toggleUserState: createAction(
    BaActions.TOGGLE_USER_STATUS,
    props<{ payload: components["schemas"]["ProductInputVo"] }>()
  ),

  releaseBa: createAction(
    BaActions.BA_RELEASE,
    props<{ payload: components["schemas"]["BAReleaseInputVo"] }>()
  ),

  exportBa: createAction(BaActions.EXPORT_BA),
  BaExported: createAction(BaActions.BA_EXPORTED),
  BaLeave: createAction(BaActions.RELEASE_BA),
  loadOutletAssociations: createAction(
    BaActions.LOAD_OUTLET_ASSOCIATIONS,
    props<{ id: number }>()
  ),
  loadOutletAssociationsSuccess: createAction(
    BaActions.LOAD_OUTLET_ASSOCIATIONS_SUCCESS,
    props<{ data: unknown[] }>()
  ),
  removeOutletAssociation: createAction(
    BaActions.REMOVE_OUTLET_ASSOCIATION,
    props<{ asscId: number; outletId: number }>()
  ),
  removeOutletAssociationSuccess: createAction(
    BaActions.REMOVE_OUTLET_ASSOCIATION_SUCCESS
  ),
  clearAssociationState: createAction(BaActions.CLEAR_ASSC_STATE),
  emptyAction: createAction("[BA] Empty Action"),
};
