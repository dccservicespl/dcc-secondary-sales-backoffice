import { IProductState } from "./product.state";
import { createFeatureSelector, createSelector } from "@ngrx/store";

export const selectProductFeatureState =
  createFeatureSelector<IProductState>("products");

export const selectProductTree = createSelector(
  selectProductFeatureState,
  (state) => state.products
);

export const selectCategories = createSelector(
  selectProductFeatureState,
  (state) => (state.products.length === 0 ? [] : state.products[0].children)
);

export const selectSubcategories = (categoryId: string) =>
  createSelector(selectCategories, (state) => {
    const category = state.filter((item: any) => item.data.id === +categoryId);
    return category.length === 0 ? [] : category[0].children;
  });

export const selectProducts = (categoryId: string, subcategoryId: string) =>
  createSelector(selectSubcategories(categoryId), (state) => {
    console.log(state);
    const product = state.filter(
      (item: any) => item.data.id === +subcategoryId
    );
    return product.length === 0 ? [] : product[0].children;
  });
