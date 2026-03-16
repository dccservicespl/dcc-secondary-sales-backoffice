import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderListComponent } from './component/order-list/order-list.component';
import { OrderViewComponent } from './component/order-view/order-view.component';
import { PrimeNgModule } from '../shared/primeng.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '@ojb/shared';
import { DialogModule } from 'primeng/dialog';
import { RouterModule } from '@angular/router';
import { OrderPageComponent } from './page/order-page/order-page.component';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { TourPlanReducer } from '../tourplan/store/tourPlan.reducers';
import { OrderReducer } from './store/order.reducers';
import { OrderEffects } from './store/order.effects';



@NgModule({
  declarations: [
    OrderListComponent,
    OrderViewComponent,
    OrderPageComponent
    
  ],
  imports: [
    CommonModule,
    PrimeNgModule,
    RouterModule.forChild([
      {
        path:"",
        component:OrderPageComponent,
        children: [
          {path:"",component:OrderListComponent},
          {path:":id",component:OrderViewComponent},
        ]
      }
    ]),
    ReactiveFormsModule,
    SharedModule,
    DialogModule,
    StoreModule.forFeature("order", OrderReducer),
    EffectsModule.forFeature([OrderEffects]),
  ]
})
export class OrderModule { }
