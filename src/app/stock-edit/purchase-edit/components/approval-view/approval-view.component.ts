import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { components } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { ConfirmationService } from "primeng/api";
import { Observable } from "rxjs";
import { fromEditActions } from "src/app/stock-edit/store/edit.actions";
import {
  selectCurrentStock,
  selectLastLog,
} from "src/app/stock-edit/store/edit.selectors";

@Component({
  selector: "app-approval-view",
  templateUrl: "./approval-view.component.html",
  styleUrls: ["./approval-view.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class ApprovalViewComponent {
  stock$?: Observable<components["schemas"]["StockEntryVo"]>;
  remarks?: string;

  lastLog$: Observable<components["schemas"]["StockEntryLogVo"] | null>;
  constructor(
    private store: Store,
    private activatedRoute: ActivatedRoute,
    private confirmService: ConfirmationService
  ) {
    this.stock$ = this.store.select(selectCurrentStock);
    this.lastLog$ = this.store.select(selectLastLog);
    this.remarks = undefined;
  }

  ngOnInit() {
    this.lastLog$.subscribe((log) => console.log("Log: ", log));
    if (this.activatedRoute.snapshot.paramMap.get("id")) {
      this.store.dispatch(
        fromEditActions.fetchCurrentStock({
          id: this.activatedRoute.snapshot.paramMap.get("id") || "",
        })
      );
    }
  }

  downloadInvoice(invoice: components["schemas"]["StockEntryVo"]) {
    this.store.dispatch(fromEditActions.downloadInvoice({ stock: invoice }));
  }

  updateStockStatus(
    stock: components["schemas"]["StockEntryVo"],
    status: string
  ) {
    console.log("stock :: ",stock.outlet?.id);
    
    this.store.dispatch(
      fromEditActions.updateStockStatus({
        payload: {
          approvalStatus: status,
          stockEntryVo: stock,
          userType: localStorage.getItem("type") || undefined,
          remarks: this.remarks,
          outletId :stock.outlet?.id,
          stockStatus:stock.stockStatus
        },
      })
    );
  }

  approvalConfirmation(
    stock: components["schemas"]["StockEntryVo"],
    status: string
  ) {
    this.confirmService.confirm({
      header: "Approval Confirmation",
      message: "Are you sure to Approve the Purchase Edit Request?",
      acceptIcon: "none",
      rejectIcon: "none",
      rejectButtonStyleClass: "p-button-secondary",
      accept: () =>{
        this.updateStockStatus(stock, status),
        this.confirmService.close;
        
      } 
    });
  }
  rejectionConfirmation(
    stock: components["schemas"]["StockEntryVo"],
    status: string
  ) {
    this.confirmService.confirm({
      header: "Approval Confirmation",
      message: "Are you sure to Reject the Purchase Edit Request?",
      acceptIcon: "none",
      rejectIcon: "none",
      rejectButtonStyleClass: "p-button-secondary",
      accept: () => {
        this.updateStockStatus(stock, status),
        this.confirmService.close;
        
      }
      
    });
  }
  ngOnDestroy() {
    this.store.dispatch(fromEditActions.resetPurchaseDetailsStore());
  }
}
