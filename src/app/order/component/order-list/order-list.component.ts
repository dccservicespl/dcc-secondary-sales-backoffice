import { Component } from '@angular/core';
import { components } from '@ojb/shared';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { fromOrderAction } from '../../store/order.action';
import { selectFilterCount, selectPaginatedData, selectRecordCount, selectSize } from '../../store/order.selectors';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss']
})
export class OrderListComponent {


  orderList!:Observable<components["schemas"]["OrderVo"][]>
  size$!: Observable<number>;
  recordCount$!: Observable<number>;
  filterCount$!: Observable<number>;
  filters!: FormGroup;
  
  constructor(private store: Store, private fb: FormBuilder,){
    this.orderList = this.store.select(selectPaginatedData);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.buildFilterForm();
  }


  ngOnInit(): void {
    
    this.store.dispatch(
      fromOrderAction.fetch({
        payload:{page:1,size:10,}
      })
    )
    console.log('After dispatching action');
    
  }

  buildFilterForm() {
    this.filters = this.fb.group({
      rqstDate: [null],
      outlet: [null],
      user: [null],
    });
  }


  paginate($event: any) {
    this.store.dispatch(
      fromOrderAction.fetch({
        payload: {
          page: $event.page + 1,
          size: $event.rows,
        },
      })
    );
  }

  applyFilters(opControl: any) {}

  clearFilters() {
    // this.filters.reset();
    // this.selectedFilters = [];
    // this.store.dispatch(
    //   fromStockActions.clearFilters({
    //     filters: {
    //       size: 10,
    //       page: 1,
    //     },
    //   })
    // );
  }
}
