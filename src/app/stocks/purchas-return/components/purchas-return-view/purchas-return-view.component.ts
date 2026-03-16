import { Component } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { components } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Observable } from "rxjs";
import { fromStockActions } from "src/app/stocks/store/stocks.action";
import { selectCurrentStock } from "src/app/stocks/store/stocks.selectors";
@Component({
  selector: 'app-purchas-return-view',
  templateUrl: './purchas-return-view.component.html',
  styleUrls: ['./purchas-return-view.component.scss'],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class PurchasReturnViewComponent {
  stock$!: Observable<components["schemas"]["StockEntryVo"]>;
  TotalAmount: any;
  constructor(private store: Store, private activatedRoute: ActivatedRoute) {
    this.stock$ = this.store.select(selectCurrentStock);
  }
  ngOnInit() {
    if (this.activatedRoute.snapshot.paramMap.get("id")) {
      this.store.dispatch(
        fromStockActions.fetchCurrentStock({
          id: this.activatedRoute.snapshot.paramMap.get("id") || "",
        })
      );
    }
  }

  downloadInvoice(invoice: components["schemas"]["StockEntryVo"]) {
    this.store.dispatch(fromStockActions.downloadInvoice({ stock: invoice }));
  }

  ngOnDestroy() {
    this.store.dispatch(fromStockActions.resetPurchaseDetailsStore());
  }
}
