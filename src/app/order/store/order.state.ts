import { components } from "@ojb/shared";

export interface IFilters{
    rqstDate?: string[];
    beat?:components["schemas"]["BeatName"];
    user?:components["schemas"]["UserDetailsVo"];
    outlet?:components["schemas"]["OutletVo"];
    page:number;
    size:number;
}

export interface IOrderState{
    currentOrder:components["schemas"]["OrderDtlVo"]
    paginatedList:{
        page:number;
        size:number;
        filter:IFilters;
        data:any[];
        recordCount:number;
    };
    OrderList:{
        data:any[];
        recordCount:number;
    }

}

export const OrderState : IOrderState = {
    paginatedList:{
        page:1,
        size:10,
        data:[],
        recordCount:0,
        filter:{
            page:1,
            size:10,
        },
    },
    OrderList: {
        data: [],
        recordCount: 0,
    },
    currentOrder: {
        id: undefined,
      orderVo: undefined,
      productId:undefined,
      categoryName: undefined,
      subCategoryName: undefined,
      productMRP: undefined,
      noOfProduct:undefined,
      amountOfProduct:undefined,
    }
}