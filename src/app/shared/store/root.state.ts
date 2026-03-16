import { components } from "../api/models";

export interface IPriorityUserType {
  priority: number;
  data: components["schemas"]["UserTypeVo"][];
}

export interface IPriorUser {
  userType: number;
  data: components["schemas"]["UserDetailsVo"][];
}
export interface IRootState {
  user: components["schemas"]["UserDetailsVo"];
  zones: string[];
  divisions: components["schemas"]["DropdownMasterVo"][];
  employmentTypes: string[];
  states: string[];
  userTypes: components["schemas"]["UserTypeVo"][];
  beats: components["schemas"]["BeatName"][];
  beatTypes: components["schemas"]["BeatTypeMst"][];
  dropdownMasters: {
    salary: {
      fieldType: string;
      data: components["schemas"]["DropdownMasterVo"][];
    };
    zone: {
      fieldType: string;
      data: components["schemas"]["DropdownMasterVo"][];
    };
    outletChannel: {
      fieldType: string;
      data: components["schemas"]["DropdownMasterVo"][];
    };
    outlet_channel: {
      fieldType: string;
      data: components["schemas"]["DropdownMasterVo"][];
    };
    outlet: {
      fieldType: string;
      data: components["schemas"]["DropdownMasterVo"][];
    };
    division: {
      fieldType: string;
      data: components["schemas"]["DropdownMasterVo"][];
    };
  };
  outlets: components["schemas"]["OutletVo"][];
  productCategory: components["schemas"]["ProductCategoryVo"][];
  productCategoryList: components["schemas"]["ProductCategoryVo"][];
  distributorList: components["schemas"]["DistributorVo"][];
  associatedName : components["schemas"]["DistributorVo"][];
  priorUserTypes: IPriorityUserType[];
  priorUsers: IPriorUser[];
}

export const RootState: IRootState = {
  zones: ["East", "West", "North", "South"],
  employmentTypes: ["Payroll", "Non Payroll"],
  states: [],
  user: {
    id: undefined,
    fullName: undefined,
    contactNumber: undefined,
    userType: undefined,
    userCred: undefined,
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
  divisions: [],
  userTypes: [],
  dropdownMasters: {
    salary: {
      fieldType: "",
      data: [],
    },
    zone: {
      fieldType: "",
      data: [],
    },
    outletChannel: {
      fieldType: "",
      data: [],
    },
    division: {
      fieldType: "",
      data: [],
    },
    outlet: {
      fieldType: "",
      data: [],
    },
    outlet_channel: {
      fieldType: "",
      data: [],
    },
  },
  outlets: [],
  productCategory: [],
  productCategoryList: [],
  distributorList: [],
  associatedName: [],
  priorUserTypes: [],
  priorUsers: [],
  beats: [],
  beatTypes: [],
};
