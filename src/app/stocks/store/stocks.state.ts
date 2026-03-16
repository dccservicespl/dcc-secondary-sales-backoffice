import { components } from "@ojb/shared";

export interface IFilters {
  purchaseDate?: string;
  rqstDate?: string[];
  activityType?: string[];
  stockStatus?: string[];
  user?: components["schemas"]["UserDetailsVo"];
  outlet?: components["schemas"]["OutletVo"];
  page: number;
  size: number;
}
export interface IStockState {
  currentStock: components["schemas"]["StockEntryDtlVo"];
  paginatedList: {
    page: number;
    size: number;
    filters: IFilters;
    data: any[];
    recordCount: number;
  };
  OutletStockList: {
    data: any[];
    recordCount: number;
  };
  stocksTransferred: boolean;
}

export const StockState: IStockState = {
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
    stockEntryVo: undefined,
    productId: undefined,
    noOfPcs: undefined,
    amount: undefined,
  },
  OutletStockList: {
    data: [],
    recordCount: 0,
  },
  stocksTransferred: true,
};
