import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { map, switchMap } from "rxjs";
import { ProductService } from "../service/product.service";
import { fromProductActions } from "./product.action";

@Injectable()
export class ProductEffects {
  constructor(
    private actions$: Actions,
    private productService: ProductService
  ) {}

  loadProducts = createEffect(() =>
    this.actions$.pipe(
      ofType(fromProductActions.loadProduct),
      switchMap((action) =>
        this.productService.fetchProducts().pipe(
          map((res) =>
            fromProductActions.loadProductSuccess({
              data: this.productService.buildTree(res.data),
            })
          )
        )
      )
    )
  );
}
