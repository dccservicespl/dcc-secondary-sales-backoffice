import { createReducer, on } from "@ngrx/store";
import { fromProductActions } from "./product.actions";
import { IProductState, ProductState } from "./product.state";

export const ProductReducer = createReducer<IProductState>(
  ProductState,
  on(fromProductActions.fetchSuccess, (state, action) => ({
    ...state,
    paginatedList: {
      page: action.page,
      size: action.size,
      filters: action.filters,
      data: action.data,
      recordCount: action.recordCount,
    },
  })),
  on(fromProductActions.paginate, (state, action) => ({
    ...state,
    paginatedList: {
      ...state.paginatedList,
      page: action.page,
      size: action.size,
    },
  })),
  on(fromProductActions.fetchCurrentProductSuccess, (state, action) => ({
    ...state,
    currentProduct: {
      ...action.data,
    },
  })),
  on(fromProductActions.clearFilters, (state) => ({
    ...state,
    paginatedList: {
      page: 1,
      size: 10,
      data: [],
      filters: {
        page: 1,
        size: 10,
      },
      recordCount: 0,
    },
  }))
  // on(fromProductActions.fileChosen, (state, action) => {
  //   let files = cloneDeep(state.chosenFiles);
  //   console.log("files: ", action.files);

  //   files.push({ ...action.files });
  //   return { ...state, chosenFiles: files };
  // })
);
