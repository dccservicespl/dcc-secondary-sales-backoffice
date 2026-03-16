import { createReducer, on } from "@ngrx/store";
import { createReadStream } from "fs";
import { fromTourPlanAction } from "./tourPlan.action";
import { ITourPlanState, TourPlanState } from "./tourPlan.state";

export const TourPlanReducer = createReducer<ITourPlanState>(
    TourPlanState,
    on(fromTourPlanAction.fetchSuccess,(state,action)=>({
        ...state,
        paginatedList:{
            page:action.page,
            size: action.size,
            filters: action.filters,
        data: action.data,
        recordCount: action.recordCount,
            
        },
    })),
    on(fromTourPlanAction.paginate, (state,action ) => ({
        ...state,
        paginatedList:{
            ...state.paginatedList,
            page: action.page,
            size: action.size,
        },
    
    })),

    on(fromTourPlanAction.fetchTourPlanByIdSuccess, (state, action) => ({
        ...state,
        currentTourPlan:action.data
      })),

      on(fromTourPlanAction.clearFilters, (state) => ({
          ...state,
          paginatedList: {
              page : 1,
              size : 10,
              data: [],
              filters : {
                  soId:undefined,
                  zoneId: undefined,
                  page: 1,
                  size:10
              },
              recordCount :0,
          }
      })),

    on(fromTourPlanAction.fetchTourPlanDaysSuccess,(state,action) => ({
        ...state,
        tourPlanDays: action.data,
    })),

    on(fromTourPlanAction.deleteTourPlanDaySuccess, (state, { id }) => ({
        ...state,
        tourPlanDays: state.tourPlanDays.filter(item => item.id !== id),
    }))
)