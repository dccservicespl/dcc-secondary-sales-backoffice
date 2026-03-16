import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { PrimeNgModule, SharedModule } from "@ojb/shared";
import { ConfirmationService } from "primeng/api";
import { CategoryListComponent } from "./components/category-list/category-list.component";
import { ProductListComponent } from "./components/product-list/product-list.component";
import { ProductViewComponent } from "./components/product-view/product-view.component";
import { SubcategoryListComponent } from "./components/subcategory-list/subcategory-list.component";
import { PageComponent } from "./page/page.component";
import { routes } from "./routes";
import { ProductEffects } from "./store/product.effect";
import { ProductReducer } from "./store/product.reducer";

@NgModule({
  declarations: [
    PageComponent,
    CategoryListComponent,
    SubcategoryListComponent,
    ProductListComponent,
    ProductViewComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
    StoreModule.forFeature("products", ProductReducer),
    EffectsModule.forFeature([ProductEffects]),
    PrimeNgModule,
  ],
  providers: [ConfirmationService],
})
export class ProductModule {}
