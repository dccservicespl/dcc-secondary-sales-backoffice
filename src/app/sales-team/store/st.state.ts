import { components } from "@ojb/shared";

export interface IFilters {
  fullName?: string;
  userType?: components["schemas"]["UserTypeVo"];
  formType?: "BA" | "ST";
  username?: string;
  companyZone?: components["schemas"]["DropdownMasterVo"];
  outlet?: components["schemas"]["OutletVo"];
  reportingTo?: components["schemas"]["UserDetailsVo"];
  page: number;
  size: number;
}
export interface IStState {
  currentSt: components["schemas"]["UserDetailsVo"];
  paginatedList: {
    page: number;
    size: number;
    filters: IFilters;
    data: any[];
    recordCount: number;
  };
}

export const StState: IStState = {
  currentSt: {
    id: undefined,
    fullName: undefined,
    contactNumber: undefined,
    userType: undefined,
    userCred: undefined,
    assotiateOutletList: undefined,
    assotiateOutlet: undefined,
    companyZone: undefined,
    employeeType: undefined,
    reportingTo: undefined,
    address: undefined,
    city: undefined,
    state: undefined,
    country: undefined,
    pin: undefined,
    dateOfJoining: undefined,
    releaseDate: undefined,
    salary: undefined,
    productDivision: undefined,
    isActive: undefined,
    createdOn: undefined,
    createdBy: undefined,
    updatedOn: undefined,
    updatedBy: undefined,
  },
  paginatedList: {
    page: 1,
    size: 10,
    data: [],
    recordCount: 0,
    filters: {
      formType: "ST",
      outlet: undefined,
      fullName: undefined,
      username: undefined,
      userType: undefined,
      companyZone: undefined,
      page: 1,
      size: 10,
      reportingTo: undefined,
    },
  },
};
