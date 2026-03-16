import { components } from "@ojb/shared";

export interface IFilters {
  soId?: components["schemas"]["UserDetailsVo"];
  beatId?: components["schemas"]["BeatChangeReqVo"];
  fromDate?: string;
  toDate?: string;
  page: number;
  size: number;
  planStatus?: string[];
}

export interface IBeatChangeState {
  currentBeatChangeReq: components["schemas"]["BeatChangeReqVo"];
  paginatedList: {
    page: number;
    size: number;
    filters: IFilters;
    data: any[];
    recordCount: number;
  };
}

export const BeatChangeState: IBeatChangeState = {
  currentBeatChangeReq: {
    id: undefined,
    createdOn: undefined,
    updatedOn: undefined,
    createdBy: undefined,
    updatedBy: undefined,
    tourPlanId: undefined,
    tourPlanDate: undefined,
    remarks: undefined,
    lastBeat: undefined,
    updatedBeat: undefined,
    status: undefined,
    soId: undefined,
  },
  paginatedList: {
    page: 0,
    size: 0,
    filters: {
      page: 1,
      size: 10,
      soId: undefined,
      fromDate: undefined,
      toDate: undefined,
      beatId: undefined,
    },
    data: [],
    recordCount: 0,
  },
};
