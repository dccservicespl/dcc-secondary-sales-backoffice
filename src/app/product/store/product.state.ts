export enum NodeType {
  CATEGORY,
  SUBCATEGORY,
  PRODUCT,
}
export interface IProductState {
  products: any[];
  currentCategory: string;
}

export const ProductState: IProductState = {
  products: [],
  currentCategory: "",
};
