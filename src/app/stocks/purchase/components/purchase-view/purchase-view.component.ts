import { Component, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { components } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Observable } from "rxjs";
import { fromStockActions } from "src/app/stocks/store/stocks.action";
import { selectCurrentStock } from "src/app/stocks/store/stocks.selectors";

@Component({
  selector: "app-purchase-view",
  templateUrl: "./purchase-view.component.html",
  styleUrls: ["./purchase-view.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class PurchaseViewComponent {
  stock$!: Observable<components["schemas"]["StockEntryVo"]>;
  TotalAmount: any;
  totalAmountDisplay: any;
  totalQtyDisplay: any;
  constructor(private store: Store, private activatedRoute: ActivatedRoute) {
    this.stock$ = this.store.select(selectCurrentStock);
    this.stock$.subscribe((res:any)=> {
        console.log(res);
        this.totalAmountDisplay = res?.stockEntryDtlVo?.map((ele:any) => ele?.amount).reduce((prev:any, curr:any) => +prev + +curr, 0);
        this.totalQtyDisplay = res?.stockEntryDtlVo?.map((ele:any) => ele?.noOfPcs).reduce((prev:any, curr:any) => +prev + +curr, 0);
        
    })
    console.log(this.stock$.subscribe({}));
    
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
