import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { components } from '@ojb/shared';
import { ConfirmationService } from 'primeng/api';
import { Observable } from 'rxjs';
import { fromEditActions } from 'src/app/stock-edit/store/edit.actions';
import { selectCurrentStock, selectLastLog } from 'src/app/stock-edit/store/edit.selectors';

@Component({
  selector: 'app-opening-stock-edi-view',
  templateUrl: './opening-stock-edi-view.component.html',
  styleUrls: ['./opening-stock-edi-view.component.scss']
})
export class OpeningStockEdiViewComponent {
  
  stock$?: Observable<components["schemas"]["StockEntryVo"]>;
  lastLog$: Observable<components["schemas"]["StockEntryLogVo"] | null>;
  remarks?: string;

  constructor(private activatedRoute: ActivatedRoute,private store: Store,
    private confirmService: ConfirmationService){
    this.stock$ = this.store.select(selectCurrentStock);
    this.lastLog$ = this.store.select(selectLastLog);
    this.remarks = undefined;
  }


  ngOnInit(){
    this.lastLog$.subscribe((log) => console.log("Opening Stock Edit Log: ", log));
    if(this.activatedRoute.snapshot.paramMap.get("id")){
      this.store.dispatch(
        fromEditActions.fetchCurrentStock({
          id : this.activatedRoute.snapshot.paramMap.get("id") || "",
        })
      );

    }
  }

  updateStockStatus(
    stock: components["schemas"]["StockEntryVo"],
    status: string
  ) {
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
      message: "Are you sure to Approve the Stock Edit Request?",
      acceptIcon: "none",
      rejectIcon: "none",
      rejectButtonStyleClass: "p-button-secondary",
      accept: () => this.updateStockStatus(stock, status),
    });
  }

  // approvalConfirmation(){
  //   console.log("remarks ---> ",this.remarks);
    
  // }
  rejectionConfirmation(
    stock: components["schemas"]["StockEntryVo"],
    status: string
  ) {
    this.confirmService.confirm({
      header: "Approval Confirmation",
      message: "Are you sure to Reject the Stock Edit Request?",
      acceptIcon: "none",
      rejectIcon: "none",
      rejectButtonStyleClass: "p-button-secondary",
      accept: () => this.updateStockStatus(stock, status),
    });
  }

  ngOnDestroy() {
    this.store.dispatch(fromEditActions.resetPurchaseDetailsStore());
  }

}
