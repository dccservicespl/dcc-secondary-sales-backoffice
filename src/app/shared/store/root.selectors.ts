import { createFeatureSelector, createSelector } from "@ngrx/store";
import { memoize } from "lodash";
import { IRootState } from "./root.state";

export const selectSharedFeature = createFeatureSelector<IRootState>("root");

export const selectZones = createSelector(
  selectSharedFeature,
  (state) => state.zones
);

export const selectDivisions = createSelector(
  selectSharedFeature,
  (state) => state.divisions
);
export const selectEmploymentTypes = createSelector(
  selectSharedFeature,
  (state) => state.employmentTypes
);

export const selectStates = createSelector(
  selectSharedFeature,
  (state) => state.states
);

export const selectUserTypes = (formType: "BA" | "ST") =>
  createSelector(selectSharedFeature, (state) => state.userTypes);

export const selectAllDropdownMasterState = createSelector(
  selectSharedFeature,
  (state) => state.dropdownMasters
);

export const selectDropdownMasterByFieldType = (
  fieldType: keyof IRootState["dropdownMasters"]
) =>
  createSelector(selectAllDropdownMasterState, (state) => {
    return state[fieldType] ? state[fieldType].data : [];
  });

// export const selectDropdownMasterDataByFieldType = (
//   fieldType: keyof IRootState["dropdownMasters"]
// ) =>
//   createSelector(selectDropdownMasterByFieldType(fieldType), (state) => state.);

export const selectOutlets = createSelector(
  selectSharedFeature,
  (state) => state.outlets
);
export const selectDistributor = createSelector(
  selectSharedFeature,
  (state) => state.distributorList
);

export const selectAssociatedName = createSelector(
  selectSharedFeature,
  (state) => state.associatedName
);
export const selectPriorUserTypes = createSelector(
  selectSharedFeature,
  (state) => state.priorUserTypes
);

export const selectPriorityUserTypes = (priority: number) =>
  createSelector(selectPriorUserTypes, (state) =>
    state.filter((_) => _.priority === priority)
  );
export const selectPriorityUserTypesData = (priority: number) =>
  createSelector(selectPriorityUserTypes(priority), (state) => {
    return state.length === 0 ? [] : state[0].data;
  });

export const selectAllPriorUsersByType = createSelector(
  selectSharedFeature,
  (state) => state.priorUsers
);
export const selectPriorUsersByType = (userType: number) =>
  createSelector(selectAllPriorUsersByType, (state) => {
    return state.filter((_) => _?.userType === userType);
  });

export const selectPriorUsersDataByType = memoize((userType: number) =>
  createSelector(selectPriorUsersByType(userType), (state) => {
    return state.length === 0 ? [] : state[0].data;
  })
);

export const selectPriorUsersDataByTypeAlt = (userType: number) =>
  createSelector(selectPriorUsersByType(userType), (state) => {
    return state.length === 0 ? [] : state[0].data;
  });
export const selectProductCategory = createSelector(
  selectSharedFeature,
  (state) => state.productCategory
);

export const selectProductCategoryList = createSelector(
  selectSharedFeature,
  (state) => state.productCategoryList
);

export const selectBeats = createSelector(
  selectSharedFeature,
  (state) => state.beats
);

export const selectBeatTypes = createSelector(
  selectSharedFeature,
  (state) => state.beatTypes
);
