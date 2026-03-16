import { createAction, props } from "@ngrx/store";
import { components } from "../api/models";
import { RootActions } from "./root-actions.type";

export const fromRootActions = {
  login: createAction(
    RootActions.LOGIN,
    props<{ payload: components["schemas"]["SignUpVo"] }>()
  ),
  loginSuccess: createAction(
    RootActions.LOGIN_SUCCESS,
    props<{ data: components["schemas"]["ApiResponse"] }>()
  ),
  refresh: createAction(RootActions.REFRESH_USER),
  refreshSuccess: createAction(RootActions.REFRESH_USER_SUCCESS),
  loadUser: createAction(RootActions.LOAD_USER),
  loadUserSuccess: createAction(
    RootActions.LOAD_USER_SUCCESS,
    props<{ data: components["schemas"]["UserDetailsVo"] }>()
  ),
  loadStates: createAction(
    RootActions.LOAD_STATES,
    props<{ countryId: string }>()
  ),
  loadStatesSuccess: createAction(
    RootActions.LOAD_STATES_SUCCESS,
    props<{ states: string[] }>()
  ),
  loadDivisions: createAction(RootActions.LOAD_DIVISIONS),
  loadDivisionsSuccess: createAction(
    RootActions.LOAD_DIVISIONS_SUCCESS,
    props<{ data: components["schemas"]["DropdownMasterVo"][] }>()
  ),
  loadUsertypes: createAction(
    RootActions.LOAD_USERTYPES,
    props<{ formType: "BA" | "ST" }>()
  ),
  loadUsertypesSuccess: createAction(
    RootActions.LOAD_USERTYPES_SUCCESS,
    props<{ data: components["schemas"]["UserTypeVo"][] }>()
  ),
  loadDropdownMaster: createAction(
    RootActions.LOAD_DROPDOWN_MASTER,
    props<{ fieldType: string }>()
  ),
  loadDropdownMasterSuccess: createAction(
    RootActions.LOAD_DROPDOWN_MASTER_SUCCESS,
    props<{
      fieldType: string;
      data: components["schemas"]["DropdownMasterVo"][];
    }>()
  ),

  loadBeatName: createAction(RootActions.LOAD_BEATS),
  loadBeatNameSuccess: createAction(
    RootActions.LOAD_BEATS_SUCCESS,
    props<{ data: components["schemas"]["BeatName"][] }>()
  ),

  loadBeatTypeName: createAction(RootActions.LOAD_BEAT_TYPES),
  loadBeatTypeNameSuccess: createAction(
    RootActions.LOAD_BEAT_TYPES_SUCCESS,
    props<{ data: components["schemas"]["BeatTypeMst"][] }>()
  ),

  searchOutlet: createAction(
    RootActions.SEARCH_OUTLET,
    props<{ payload: components["schemas"]["OutletInputVo"] }>()
  ),
  searchOutletSuccess: createAction(
    RootActions.SEARCH_OUTLET_SUCCESS,
    props<{ data: components["schemas"]["OutletVo"][] }>()
  ),

  fetchPriorUserTypes: createAction(
    RootActions.FETCH_PRIOR_USER_TYPES,
    props<{ priority: number }>()
  ),
  fetchPriorUserTypesSuccess: createAction(
    RootActions.FETCH_PRIOR_USER_TYPES_SUCCESS,
    props<{ priority: number; data: components["schemas"]["UserTypeVo"][] }>()
  ),
  searchUser: createAction(
    RootActions.SEARCH_USER,
    props<{ payload: components["schemas"]["UserSearchInputVo"] }>()
  ),
  searchUserSuccess: createAction(
    RootActions.SEARCH_USER_SUCCESS,
    props<{
      userType: number;
      data: components["schemas"]["UserDetailsVo"][];
    }>()
  ),
  searchUserType: createAction(
    RootActions.SEARCH_USER_SUCCESS,
    props<{ payload: components["schemas"]["UserSearchInputVo"] }>()
  ),
  searchUserTypeSuccess: createAction(
    RootActions.SEARCH_USER_SUCCESS,
    props<{ priority: number; data: components["schemas"]["UserDetailsVo"] }>()
  ),
  errorOccured: createAction(
    RootActions.ERROR_OCCURED,
    props<{ message: string; msgBoxKey: string }>()
  ),
  searchProductCategory: createAction(
    RootActions.SEARCH_PRODUCT_CATEGORY,
    props<{ parent: number }>()
  ),
  searchProducrCategorySuccess: createAction(
    RootActions.SEARCH_PRODUCT_CATEGORY_SUCESS,
    props<{
      parent: number;
      data: components["schemas"]["ProductCategoryVo"][];
    }>()
  ),
  categoryList: createAction(
    RootActions.CATEGORY_LIST,
    props<{ parent: number }>()
  ),

  CategoryListSuccess: createAction(
    RootActions.CATEGORY_LIST_SUCESS,
    props<{
      parent: number;
      data: components["schemas"]["ProductCategoryVo"][];
    }>()
  ),

  categoryListItem: createAction(
    RootActions.CATEGORY_LIST_ITEM,
    props<{ parent: number }>()
  ),

  CategoryListItemSuccess: createAction(
    RootActions.CATEGORY_LIST_ITEM_SUCESS,
    props<{
      parent: number;
      data: components["schemas"]["ProductCategoryVo"][];
    }>()
  ),

  searchDistributor : createAction(
    RootActions.SEARCH_DISTRIBUTOR,
    props<{payload : components["schemas"]["DistributorInputVo"]}>()
  ),

  searchDistributorSuccess : createAction(
    RootActions.SEARCH_DISTRIBUTOR_SUCCESS,
    props<{ data: components["schemas"]["DistributorVo"][] }>()
  ),

  searchAssociatedName : createAction(
    RootActions.SEARCH_ASSOCIATED_NAME,
    props<{payload : components ["schemas"]["DistributorInputVo"]}>()
  ),
  searchAssociatedNameSccess : createAction(
    RootActions.SEARCH_ASSOCIATED_NAME_SUCCESS,
    props<{ data: components["schemas"]["DistributorVo"][] }>()
  ),
  logout: createAction(RootActions.LOGOUT),
  emptyAction: createAction(RootActions.EMPTY),
};
