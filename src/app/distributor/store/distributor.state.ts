import { components } from "@ojb/shared"
import { isUndefined } from "lodash";

export interface IFilters {
   
    distributorName?: components['schemas']['DistributorVo'];
      region?: components['schemas']['DistributorVo'];
      address?: components['schemas']['DistributorVo'];
      contactNumber?: components['schemas']['DistributorVo'];
      isActive?: components['schemas']['DistributorInputVo']
      pan?: components['schemas']['DistributorVo'];
      gstin?: components['schemas']['DistributorVo'];
      creditDu?: components['schemas']['DistributorVo'];
      stockist?: components['schemas']['DistributorVo'];
      userType?: number
      userId?: components['schemas']['UserDetailsVo'];
      associateName?: components['schemas']['DistributorInputVo'],
      companyZone?: components['schemas']['DropdownMasterVo'];
      page: number;
      size: number;
}

export interface IDistributorState {
    currentDistributor: components['schemas']['DistributorVo'];
    paginatedList: {
        page: number;
        size: number;
        filters: IFilters;
        data: any[];
        recordCount: number;
    };
    distributorDetails:{
        data: any[]
    }
}

export const DistributorState: IDistributorState = {
    currentDistributor: {

    id :undefined,
      distributorName:undefined,
      isActive:undefined,
      region:undefined,
      address:undefined,
      contactNumber:undefined,
      pan:undefined,
      gstin:undefined,
      creditDu:undefined,
      stockist:undefined,
      userType:undefined,
      userId:undefined,
      companyZone:undefined,
      pinCode:undefined,
    },
    paginatedList:{
        page:1,
        size:10,
        data: [],
        recordCount : 0,
        filters:{
            distributorName:undefined,
            region:undefined,
            userType:undefined,
            userId: undefined,
            companyZone:undefined,
            associateName:undefined,
            page:1,
            size:10,
        },
    },
    distributorDetails:{
        data:[]
    }

}