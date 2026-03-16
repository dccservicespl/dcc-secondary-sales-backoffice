import { components } from "@ojb/shared";

export interface IFilters {
  activityType?: string;
  activityDate?: Date[];
  userId?: components["schemas"]["UserDetailsVo"];
  outlet?: components["schemas"]["OutletVo"];
  page: number;
  size: number;
}

export interface IExportFilter {
  rqstDate: any[];
  user: components["schemas"]["UserDetailsVo"][];
  activityType?: string[];
}

export interface IUserActivity {
  currentActivity: components["schemas"]["UserActivityRegisterVo"][];
  paginatedList: {
    page: number;
    size: number;
    filters: IFilters;
    data: any[];
    recordCount: number;
  };
}

export type activityType =
  | "attendance"
  | "leave"
  | "holiday"
  | "week_off"
  | "comp_off"
  | "office_work"
  | "store_login"
  | "store_logout"
  | "day_in"
  | "day_out"
  | "stock_entry"
  | "stock_edit"
  | "purchase_entry"
  | "sale_entry"
  | "purchase_edit"
  | "sale_edit";

export const UserActivityState: IUserActivity = {
  paginatedList: {
    page: 0,
    size: 0,
    filters: {
      page: 1,
      size: 10,
    },
    data: [],
    recordCount: 0,
  },
  currentActivity: [],
};
