export interface IFilters {
  duration?: Date;
  page: number;
  size: number;
}

export interface ITargetState {
  paginatedList: {
    page: number;
    size: number;
    filters: IFilters;
    data: any[];
    recordCount: number;
  };
}

export const InitialTargetState: ITargetState = {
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
};
