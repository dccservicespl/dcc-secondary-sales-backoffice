import { createReducer, on } from "@ngrx/store";
import { updateOrAddDataByKey } from "../service/utils";
import { fromRootActions } from "./root.action";
import {
  IPriorUser,
  IPriorityUserType,
  IRootState,
  RootState,
} from "./root.state";
import { fromDistributorAction } from "src/app/distributor/store/distributor.actions";

export const SharedReducer = createReducer<IRootState>(
  RootState,
  on(fromRootActions.loadStatesSuccess, (state, action) => ({
    ...state,
    states: action.states,
  })),
  on(fromRootActions.loadUserSuccess, (state, action) => ({
    ...state,
    user: action.data,
  })),
  on(fromRootActions.loadDivisionsSuccess, (state, action) => ({
    ...state,
    divisions: action.data,
  })),
  on(fromRootActions.loadUsertypesSuccess, (state, action) => ({
    ...state,
    userTypes: action.data,
  })),
  on(fromRootActions.loadBeatNameSuccess, (state, action) => ({
    ...state,
    beats: action.data,
  })),
  on(fromRootActions.loadBeatTypeNameSuccess, (state, action) => ({
    ...state,
    beatTypes: action.data,
  })),
  on(fromRootActions.loadDropdownMasterSuccess, (state, action) => ({
    ...state,
    dropdownMasters: {
      ...state.dropdownMasters,
      [action.fieldType]: { fieldType: action.fieldType, data: action.data },
    },
  })),
  on(fromRootActions.searchOutletSuccess, (state, action) => ({
    ...state,
    outlets: action.data,
  })),
  on(fromRootActions.fetchPriorUserTypesSuccess, (state, action) => ({
    ...state,
    priorUserTypes: updateOrAddDataByKey<IPriorityUserType>(
      state.priorUserTypes,
      "priority",
      { priority: action.priority, data: action.data }
    ),
  })),
  on(fromRootActions.searchUserSuccess, (state, action) => ({
    ...state,
    priorUsers: updateOrAddDataByKey<IPriorUser>(state.priorUsers, "userType", {
      data: action.data,
      userType: action.userType,
    }),
  })),
  on(fromRootActions.searchProducrCategorySuccess, (state, action) => ({
    ...state,
    // productCategory:action.data
    productCategory: [{ id: 0, categoryName: "All" }, ...action.data],
  })),
  // on(fromRootActions.CategoryListItemSuccess, (state, action) => ({
  //   ...state,
  //   productCategoryList: [
  //     { id: 0, categoryName: 'All' },
  //     ...action.data,
  //   ],
  // }))

on(fromRootActions.CategoryListItemSuccess, (state, action) => ({
  ...state,
  productCategoryList: [
    { id: 0, categoryName: 'All' }, 
    ...action.data,
  ],
})),

on(fromRootActions.searchDistributorSuccess,(state, action) => ({
  ...state,
  distributorList: [
    
    ...action.data,
  ]

})),

on(fromRootActions.searchAssociatedNameSccess,(state, action) => ({
  ...state,
  associatedName: [
    
    ...action.data,
  ]

})),
  on(fromRootActions.CategoryListItemSuccess, (state, action) => ({
    ...state,
    productCategoryList: [{ id: 0, categoryName: "All" }, ...action.data],
  }))
);
