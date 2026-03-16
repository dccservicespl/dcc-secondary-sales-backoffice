import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ITourPlanState } from "./tourPlan.state";


export const selectTourPlanFeatureState = 
createFeatureSelector<ITourPlanState>('tourPlan');

export const selectTourPlanPaginated = createSelector(
    selectTourPlanFeatureState,
    (state) => state.paginatedList 
);

export const selectPage = createSelector(
  selectTourPlanPaginated,
  (state) => state.page
);

export const selectSize = createSelector(
  selectTourPlanPaginated,
  (state) => state.size
);

export const selectRecordCount = createSelector(
  selectTourPlanPaginated, (state) => {
    return state.recordCount;
  });

export const selectAppliedFilters = createSelector(
  selectTourPlanPaginated,
  (state) => state.filters
);

export const selectTourPlanDays = createSelector(
  selectTourPlanFeatureState,
  (state) => state.tourPlanDays
);



export const selectPaginatedData = createSelector(
  selectTourPlanPaginated,
  (state) => state.data
);
export const selectTourPlanDetailsById = createSelector(
  selectTourPlanFeatureState,
  (state) => state.tourPlanDetails
);
export const selectCurrentTourPlan = createSelector(
  selectTourPlanFeatureState,
  (state) => state.currentTourPlan
);