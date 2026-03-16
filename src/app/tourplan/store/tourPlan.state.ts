import { components } from "@ojb/shared";

export interface IFilters{
    planStatus?: string[];
    soId?:components['schemas']['TourPlanVo'],
    zoneId?: components["schemas"]["DropdownMasterVo"];
    page:number;
    size:number;
}

export interface ITourPlanState {
    currentTourPlan: components["schemas"]["TourPlanDtlVo"];
    paginatedList : {
        page: number;
        size: number;
        filters: IFilters;
        data: any[];
        recordCount : number;
    };
    tourPlanDetails:{
        data: any[]
    };
    tourPlanDays: components["schemas"]["TourPlanDaysMst"][];
}

export const TourPlanState : ITourPlanState  = {
    currentTourPlan: {
        id: undefined,
        tourPlanVo: undefined,
        tourPlanActivityMstId: undefined,
        //   beatId: undefined,
        planDate: undefined,
        joinWorkUserId: undefined,
        userReason: undefined,
        planDetails: undefined,
    },
    paginatedList: {
        page: 0,
        size: 0,
        filters: {
            page: 1,
            size: 10,
            soId: undefined,
            zoneId: undefined,
        },
        data: [],
        recordCount: 0
    },
    tourPlanDetails: {
        data: []
    },
    tourPlanDays: [],
}