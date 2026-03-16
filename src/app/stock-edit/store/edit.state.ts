import { components } from "@ojb/shared";

export interface IFilters {
  stockStatus?: string[];
  activityType?: string[];
  userId?: components["schemas"]["UserDetailsVo"];
  outlet?: components["schemas"]["OutletVo"];
  rqstDate?: string[];
  listingActivityType?:string;
  page: number;
  size: number;
}
export interface IStockEditState {
  currentStock: components["schemas"]["StockEntryVo"];
  paginatedList: {
    page: number;
    size: number;
    filters: IFilters;
    data: any[];
    recordCount: number;
  };
}

export const StockEditState: IStockEditState = {
  paginatedList: {
    page: 1,
    size: 10,
    data: [],
    recordCount: 0,
    filters: {
      page: 1,
      size: 10,
    },
  },
  currentStock: {
    id: undefined,
    stockEntryDtlVo: undefined,
    activityType: undefined,
    transactionType: undefined,
    userId: undefined,
    outlet: undefined,
    totalNoOfItem: undefined,
    totalAmountOfItem: undefined,
    totalNoOfItemUpdated: undefined,
    totalAmountOfItemUpdated: undefined,
    invoiceNo: undefined,
    poDate: undefined,
    invoiceImageLink: undefined,
    isDamageReturn: undefined,
    stockStatus: undefined,
    createdOn: undefined,
    createdBy: undefined,
    updatedOn: undefined,
    updatedBy: undefined,
    stockEntryTempDtlVo: undefined,
    stockEntryLogVo: undefined,
    referenceReturnId: undefined,
    invoice: undefined,
    userKey: undefined,
    outletId: undefined,
    poDateStr: undefined,
    remarks: undefined,
    logRemarks: undefined,
    mediaFiles: undefined,
    transactionDate:undefined,
  },
};
