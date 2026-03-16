import { components } from "@ojb/shared";

export interface IFilters{
    rqstDate?: string[];
    user?: components["schemas"]["UserDetailsVo"];
    page:number;
    size:number;
}

export interface IChangeRequest{
    paginatedList: {
        page: number;
        size: number;
        filters: IFilters;
        data: any[];
        recordCount: number;
      };
}

export const ChangeRequestState: IChangeRequest ={

    paginatedList: {
        page: 1,
        size: 10,
        data: [],
        recordCount: 0,
        filters: {
          page: 1,
          size: 10,
          user:undefined,
          rqstDate:undefined
        },
      },
}