import { Routes } from "@angular/router";
import { PageComponent } from "./page/page.component";
import { CategoryListComponent } from "./components/category-list/category-list.component";
import { SubcategoryListComponent } from "./components/subcategory-list/subcategory-list.component";
import { ProductListComponent } from "./components/product-list/product-list.component";
import { ProductViewComponent } from "./components/product-view/product-view.component";

export const routes: Routes = [
  {
    path: "",
    component: PageComponent,
    children: [
      {
        path: "",
        children: [
          { path: "", component: CategoryListComponent },
          { path: ":catId", component: SubcategoryListComponent },
          { path: ":catId/:subId", component: ProductListComponent },
          { path: ":catId/:subId/:productId", component: ProductViewComponent },
        ],
      },
    ],
  },
];
