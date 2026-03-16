import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { components, fromRootActions } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import * as moment from "moment";
import { Observable, Subject, takeUntil } from "rxjs";
import { fromStockActions } from "src/app/stocks/store/stocks.action";
import {
  selectOutletStock,
  selectStocksTransferred,
} from "src/app/stocks/store/stocks.selectors";
@Component({
  selector: "app-outlet-stock",
  templateUrl: "./outlet-stock.component.html",
  styleUrls: ["./outlet-stock.component.scss"],
  providers: [DatePipe],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class OutletStockComponent implements OnInit {
  refreshBtnDisability!: boolean;
  outletStockForm!: FormGroup;
  filters!: FormGroup;
  filterCount$!: Observable<number>;
  selectedFilters!: any[];
  outletStockList$!: Observable<any>;
  obj: any = {
    totalopening: 0,
    totalopeningamount: 0,
    totalpurchase: 0,
    totalpurchaseamount: 0,
    totalpurchasereturn: 0,
    totalpurchasereturnamount: 0,
    totalsale: 0,
    totalsaleamount: 0,
    totalsalereturn: 0,
    totalsalereturnammount: 0,
    totaldamage: 0,
    totaldamageammount: 0,
    totalclosing: 0,
    totalclosingammount: 0,
  };

  selectedCategory!: components["schemas"]["ProductCategoryVo"];
  parent!: number;
  stocksTransferred$!: Observable<boolean>;
  componentDestroyed$$!: Subject<boolean>;

  constructor(
    private store: Store,
    private fb: FormBuilder,
    private datepipe: DatePipe
  ) {
    this.refreshBtnDisability = false;
    this.buildFilterForm();
    this.outletStockList$ = this.store.select(selectOutletStock);
    this.parent = -1;
    this.stocksTransferred$ = this.store.select(selectStocksTransferred);
    this.componentDestroyed$$ = new Subject();
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromStockActions.checkStockTransferred({
        yearMonth: moment().format("YYYY-MM"),
      })
    );
    this.callOverAllCalculation();
  }


  callOverAllCalculation() {
    this.outletStockList$.subscribe((res) => {
      if (res.length > 0) {
        let openingStock = 0;
        let openingStockAmount = 0;
        let purchase = 0;
        let purchaseAmount = 0;
        let purchaseReturn = 0;
        let purchaseReturnAmount = 0;
        let sale = 0;
        let saleAmount = 0;
        let saleReturn = 0;
        let saleReturnAmount = 0;
        let damage = 0;
        let damageAmount = 0;
        let closingStock = 0;
        let closingStockAmount = 0;

        res.forEach((element: any) => {
          openingStock += +element.openingStock;
          this.obj.totalopening = openingStock;
          openingStockAmount += +element.openingStockAmount;
          this.obj.totalopeningamount = openingStockAmount;
          purchase += +element.purchase;
          this.obj.totalpurchase = purchase;
          purchaseAmount += +element.purchaseAmount;
          this.obj.totalpurchaseamount = purchaseAmount;
          purchaseReturn += +element.purchaseReturn;
          this.obj.totalpurchasereturn = purchaseReturn;
          purchaseReturnAmount += +element.purchaseReturnAmount;
          this.obj.totalpurchasereturnamount = purchaseReturnAmount;
          sale += +element.sale;
          this.obj.totalsale = sale;
          saleAmount += +element.saleAmount;
          this.obj.totalsaleamount = saleAmount;
          saleReturn += +element.saleReturn;
          this.obj.totalsalereturn = saleReturn;
          saleReturnAmount += +element.saleReturnAmount;
          this.obj.totalsalereturnammount = saleReturnAmount;
          damage += +element.damage;
          this.obj.totaldamage = damage;
          damageAmount += +element.damageAmount;
          this.obj.totaldamageammount = damageAmount;
          closingStock += +element.closingStock;
          this.obj.totalclosing = closingStock;
          closingStockAmount += +element.closingStockAmount;
          this.obj.totalclosingammount = closingStockAmount;
        });
      } else {
        this.obj.totalopening = 0;
        this.obj.totalopeningamount = 0;
        this.obj.totalpurchase = 0;
        this.obj.totalpurchaseamount = 0;
        this.obj.totalpurchasereturn = 0;
        this.obj.totalpurchasereturnamount = 0;
        this.obj.totalsale = 0;
        this.obj.totalsaleamount = 0;
        this.obj.totalsalereturn = 0;
        this.obj.totalsalereturnammount = 0;
        this.obj.totaldamage = 0;
        this.obj.totaldamageammount = 0;
        this.obj.totalclosing = 0;
        this.obj.totalclosingammount = 0;
      }
      console.log(res);
    });
  }

  buildFilterForm() {
    this.filters = this.fb.group({
      month: [null],
      outlet: [null],
      category: [null],
      categorylist: [null],
    });
  }

  applyFilters() {
    const data = { ...this.filters.value };
    console.log("Test", data);
    this.store.dispatch(
      fromStockActions.fetchoutletStock({
        payload: {
          outletId: this.filters.value.outlet,
          categoryName: this.filters.value.category,
          subCategoryName: this.filters.value.categorylist,
          monthYr: this.datepipe.transform(this.filters.value.month, "yyyy-MM"),
        },
      })
    );
    this.callOverAllCalculation();
  }
  clearFilters() {
    this.filters.reset();
    this.store.dispatch(
      fromStockActions.fetchoutletStock({
        payload: { outletId: this.filters.value.outlet },
      })
    );
    for (let key in this.obj) {
      if (this.obj.hasOwnProperty(key)) {
        this.obj[key] = 0;
      }
    }
  }
  getSelectedFilters(formValues: any) {
    return Object.keys(formValues)
      .filter((item) => formValues[item] !== null)
      .map((item) => ({ key: item, value: formValues[item] }));
  }

  onCategorySelected(category: components["schemas"]["ProductCategoryVo"]) {
    this.selectedCategory = category;
    this.parent = category.id!;
    console.log("selected category: ", this.selectedCategory, this.parent);
  }
  patchFilters() {
    this.outletStockList$
      .pipe(takeUntil(this.componentDestroyed$$))
      .subscribe((data) => {
        this.filters.patchValue({ ...data });
      });
  }

  // exportBA() {
  //   this.store.dispatch(fromStockActions.exportoutletstock());
  // }

  refreshStocks() {
    const yearMonth = moment().format("YYYY-MM");
    this.store.dispatch(fromStockActions.refreshStocks({ yearMonth }));
  }

  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
    this.store.dispatch(fromStockActions.resetOutletStockListingStore());
  }
}
