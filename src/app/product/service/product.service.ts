import { Injectable } from "@angular/core";
import { ApiService } from "@ojb/shared";
import { NodeType } from "../store/product.state";
import { CacheService } from "./cache.service";
import { TreeService } from "./tree.service";

@Injectable({
  providedIn: "root",
})
export class ProductService {

  constructor(
    private treeService: TreeService,
    private cacheService: CacheService,
    private apiService: ApiService
  ) {
  }

  fetchProducts() {
    return this.apiService.callApi("/product/getproduct", "get");
  }

  // saveProduct(payload: components["schemas"]["ProductInputVo"]) {
  //   return this.apiService.callApi()
  // }
  buildTree(data: any[]) {
    const dataRoot: any = {
      name: "Categories",
      categories: data,
    };
    const treeRoot: any = {
      key: "0",
      label: "Categories",
      icon: "pi pi-th-large",
      children: [],
      data: {
        url: "/products",
        parent: undefined,
      },
      parent: undefined,
    };
    const url = "/products";
    dataRoot.categories.forEach((category: any, idx: number) => {
      const url = `${treeRoot.data.url}/${category.id}`;
      const categoryNode = {
        key: `${treeRoot.key}-${idx}`,
        label: category.name,
        type: NodeType.CATEGORY,
        icon: "pi pi-folder",
        children: [] as any,
        data: {
          ...category,
          url,
          parent: treeRoot,
        },
        parent: treeRoot,
      };

      for (let i = 0; i < category.subcategories.length; i++) {
        const subcategory = category.subcategories[i];
        const url = `${categoryNode.data.url}/${subcategory.id}`;
        const subcategoryNode = {
          key: `${categoryNode.key}-${idx}`,
          label: subcategory.name,

          type: NodeType.SUBCATEGORY,
          icon: "pi pi-folder",
          children: [] as any,
          data: {
            ...subcategory,
            url,
            parent: categoryNode,
          },
          parent: categoryNode,
        };
        for (let i = 0; i < subcategory.products.length; i++) {
          const product = subcategory.products[i];
          const url = `${subcategoryNode.data.url}/${product.id}`;
          const productNode = {
            key: `${subcategoryNode.key}-${idx}`,
            label: product.productName,
            type: NodeType.PRODUCT,
            icon: "pi pi-bookmark",
            children: undefined,
            data: {
              ...product,
              image:
                "data:image/jpeg;base64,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",
              url,
              parent: subcategoryNode,
            },
            parent: subcategoryNode,
          };
          subcategoryNode.children.push(productNode);
          this.cacheService.push(url, productNode);
        }
        categoryNode.children.push(subcategoryNode);
        this.cacheService.push(url, subcategoryNode);
      }
      treeRoot.children.push(categoryNode);
      this.cacheService.push(url, categoryNode);
    });

    this.cacheService.push(url, treeRoot);

    return Array.from([treeRoot]);
  }

  embedTreeUrl(node: any) {
    this.treeService.traverseAndTransform(node, this.generateUrl);
  }

  private generateUrl = (node: any) => {
    if (this.treeService.isParent(node)) {
      node.url = "/products";
      return;
    }
    node.url = `${this.treeService.parent(node)}/${node.data.id}`;
    return node;
  };
}
