import { createAction, props } from "@ngrx/store";
import { components } from "@ojb/shared";
import { OutletActions } from "./counter-action.types";
import { IFilters } from "./counter.state";

export const fromOutletActions = {
  search: createAction(OutletActions.SEARCH, props<{ payload: IFilters }>()),
  searchSuccess: createAction(
    OutletActions.SEARCH_SUCCESS,
    props<{
      page: number;
      size: number;
      filters: IFilters;
      data: any[];
      recordCount: number;
    }>()
  ),
  paginate: createAction(
    OutletActions.PAGINATE,
    props<{ page: number; size: number }>()
  ),
  clearFilters: createAction(
    OutletActions.CLEAR_FILTERS,
    props<{ filters: IFilters }>()
  ),

  toggleOutletState: createAction(
    OutletActions.TOGGLE_OUTLET_STATE,
    props<{ payload: components["schemas"]["OutletVo"] }>()
  ),

  findOutletById: createAction(
    OutletActions.FIND_OUTLET_BY_ID,
    props<{ id: string }>()
  ),

  findOutletByIdSuccess: createAction(
    OutletActions.FIND_OUTLET_BY_ID_SUCCESS,
    props<{ data: any }>()
  ),
  fetchAllBeatName: createAction(OutletActions.FETCH_ALL_BEAT_NAME),
  FetchAllBeatNameSuccess: createAction(
    OutletActions.FETCH_ALL_BEAT_NAME_SUCCESS,
    props<{ data: any }>()
  ),
  updateOutlet: createAction(
    OutletActions.UPDATE_OUTLET_BEATNAME_MARKET,
    props<{ payload: any[] }>()
  ),
  updateOutletSuccess: createAction(
    OutletActions.UPDATE_OUTLET_BEATNAME_MARKET_SUCCESS
  ),
  create: createAction(
    OutletActions.CREATE,
    props<{ formData: OutletCreateFormType & { id?: number } }>()
  ),
  createSuccess: createAction(OutletActions.CREATE_SUCCESS),
};

export type OutletCreateFormType = {
  outletName: string;
  outletCode?: string;
  outletType?: components["schemas"]["DropdownMasterVo"];
  outletChannel: components["schemas"]["DropdownMasterVo"];
  distributorName?: string;
  marketName?: string;
  beatName?: components["schemas"]["BeatName"];
  division: components["schemas"]["DropdownMasterVo"];
  zone: components["schemas"]["DropdownMasterVo"];
  ownerFullName?: string;
  ownerContactNumber?: number;
  address?: string;
  city?: string;
  region?: string;
  pin?: number;
  latitude?: number;
  longitude?: number;
  id?: number;
};
