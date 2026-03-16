import { components } from "@ojb/shared";

export interface IFilters {
  searchInput?: string;
  active?: boolean;
  ba?: components["schemas"]["UserDetailsVo"];
  so?: components["schemas"]["UserDetailsVo"];
  outletName?: string;
  outletCode?: string;
  outletChannel?: { id: number; channelName: string };
  page: number;
  size: number;
}

export interface IOutletState {
  paginatedList: {
    page: number;
    size: number;
    filters: IFilters;
    data: any[];
    recordCount: number;
  };
  outletDetails: {
    data: any[];
  };
  _outletDetails: components["schemas"]["OutletVo"];
  allBeatList: {
    data: any[];
  };
}

export const InitialCounterState: IOutletState = {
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
   outletDetails:{
  data:[]
   },

  _outletDetails: {
    id: undefined,
    outletName: undefined,
    outletCode: undefined,
    latitude: undefined,
    longitude: undefined,
    soUserId: undefined,
    outletChannel: undefined,
    outletType: undefined,
    market: undefined,
    beat: undefined,
    companyZone: undefined,
    distributor: undefined,
    productDivision: undefined,
    ownerFullName: undefined,
    ownerContactNumber: undefined,
    regionName: undefined,
    address: undefined,
    city: undefined,
    state: undefined,
    country: undefined,
    pin: undefined,
    isActive: undefined,
    createdOn: undefined,
    createdBy: undefined,
    updatedOn: undefined,
    updatedBy: undefined,
    outletTypeSo: undefined,
    outletCategorySo: undefined,
    outletImageLink: undefined,
    outletImg: undefined,
    outletTypeObj: undefined,
    outletChanelObj: undefined,
    companyZoneObj: undefined,
    soOutletvisitType: undefined,
    mediaFiles: undefined,
    productDiv: undefined,
  },
  allBeatList: {
    data: [],
  },
};
