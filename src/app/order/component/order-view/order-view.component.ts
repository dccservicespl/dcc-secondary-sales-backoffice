import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { components } from '@ojb/shared';
import { Observable } from 'rxjs';
import { fromOrderAction } from '../../store/order.action';
import { selectCurrentOrder } from '../../store/order.selectors';

@Component({
  selector: 'app-order-view',
  templateUrl: './order-view.component.html',
  styleUrls: ['./order-view.component.scss']
})
export class OrderViewComponent {

  orderDetail$!: Observable<components["schemas"]["OrderVo"]>;

  constructor(private activatedRoute: ActivatedRoute,private store: Store){
    this.orderDetail$ = this.store.select(selectCurrentOrder);
  }


  ngOnInit() {
    if (this.activatedRoute.snapshot.paramMap.get("id")) {
      this.store.dispatch(
        fromOrderAction.fetchCurrentOrder({
          id: this.activatedRoute.snapshot.paramMap.get("id") || "",
        })
      );
    }
  }
}
