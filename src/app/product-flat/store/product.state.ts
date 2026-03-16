export type IMediaPayload = {
  transactionId: number;
  tabName: string;
  files: File[];
};
export interface IFilters {
  divisionId?: any;
  page: number;
  size: number;
  productName?: string;
  productCode?: string;
  
}
export interface IProductState {
  currentProduct: any;
  paginatedList: {
    page: number;
    size: number;
    filters: IFilters;
    data: any[];
    recordCount: number;
  };
  chosenFiles: { formType: string; tabName: string; files: File[] }[];
}

export const ProductState: IProductState = {
  currentProduct: undefined,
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
  chosenFiles: [],
};
