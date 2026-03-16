import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { PrimeNgModule, SharedModule } from "@ojb/shared";
import { ProductListComponent } from "./components/product-list/product-list.component";
import { ProductViewComponent } from "./components/product-view/product-view.component";
import { PageComponent } from "./page/page/page.component";
import { ProductEffects } from "./store/product.effects";
import { ProductReducer } from "./store/product.reducer";
import { ProductAddComponent } from './components/product-add/product-add.component';

@NgModule({
  declarations: [PageComponent, ProductListComponent, ProductViewComponent, ProductAddComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    // BrowserAnimationsModule,
    RouterModule,
    PrimeNgModule,
    SharedModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: ProductListComponent },
          { path: ":id", component: ProductViewComponent },
        ],
      },
    ]),
    StoreModule.forFeature("product", ProductReducer),
    EffectsModule.forFeature([ProductEffects]),
  ],
})
export class ProductFlatModule {}
