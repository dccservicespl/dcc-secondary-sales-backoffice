import { createAction, props } from "@ngrx/store";
import { components } from "@ojb/shared";
import { ProductActions } from "./ProductActions.types";
import { IFilters } from "./product.state";

export const fromProductActions = {
  save: createAction(
    ProductActions.SAVE,
    props<{
      payload: { media: { images: File[]; docs: File[]; videos: string[] } };
    }>()
  ),
  saveProductData: createAction(
    ProductActions.SAVE_PRODUCT_DATA,
    props<{ payload: any; successCallback: () => void }>()
  ),
  saveSubCategory: createAction(
    ProductActions.SAVE_SUBCATEGORY_DATA,
    props<{ payload: any; successCallback: () => void }>()
  ),
  saveSuccess: createAction(ProductActions.SAVE_SUCCESS),
  fetch: createAction(
    ProductActions.FETCH_PRODUCT,
    props<{ payload: IFilters }>()
  ),
  fetchSuccess: createAction(
    ProductActions.FETCH_PRODUCT_SUCCES,
    props<{
      page: number;
      size: number;
      filters: IFilters;
      data: any[];
      recordCount: number;
    }>()
  ),
  fetchCurrentProduct: createAction(
    ProductActions.FETCH_CURRENT_PRODUCT,
    props<{ id: string }>()
  ),
  fetchCurrentProductSuccess: createAction(
    ProductActions.FETCH_CURRENT_PRODUCT_SUCCESS,
    props<{ data: any }>()
  ),
  paginate: createAction(
    ProductActions.PAGINATE,
    props<{ page: number; size: number }>()
  ),
  clearFilters: createAction(ProductActions.CLEAR_FILTERS),
  toggleUserState: createAction(
    ProductActions.TOGGLE_USER_STATUS,
    props<{ payload: components["schemas"]["ProductInputVo"] }>()
  ),

  exportProduct: createAction(
    ProductActions.EXPORT_PRODUCT,
    props<{ division: components["schemas"]["DropdownMasterVo"] }>()
  ),
  ProductExported: createAction(ProductActions.PRODUCT_EXPORTED),
  upload: createAction(ProductActions.UPLOAD, props<{ file: File }>()),
  uploadSuccess: createAction(ProductActions.UPLOAD_SUCCESS),
  toggleState: createAction(
    ProductActions.TOGGLE_STATE,
    props<{ payload: components["schemas"]["ProductInputVo"] }>()
  ),
  toggleStateSuccess: createAction(ProductActions.TOGGLE_STATE_SUCCESS),
  fileChosen: createAction(
    ProductActions.FILE_CHOSEN,
    props<{ files: { formType: string; tabName: string; files: File[] } }>()
  ),
  uploadMedia: createAction(
    ProductActions.UPLOAD_MEDIA,
    props<{ files: { formType: string; tabName: string; files: File[] }[] }>()
  ),
  uploadMediaSucess: createAction(ProductActions.UPLOAD_MEDIA_SUCCESS),
  download: createAction(ProductActions.DOWNLOAD, props<{ link: string }>()),
  updateProduct: createAction(
    ProductActions.UPDATE_PRODUCT_DATA,
    props<{ payload: any}>()
  ),
   updateProductSuccess: createAction(ProductActions.UPDATE_PRODUCT_SUCCESS),
};
