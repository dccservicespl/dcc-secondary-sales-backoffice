import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DistributorListComponent } from './components/distributor-list/distributor-list.component';
import { DistributorViewComponent } from './components/distributor-view/distributor-view.component';
import { RouterModule } from '@angular/router';
import { PrimeNgModule } from '../shared/primeng.module';
import { ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { SharedModule } from "@ojb/shared";
import { EffectsModule } from '@ngrx/effects';
import { DistributorEffect } from './store/dustributor.effects';
import { DistributorReducer } from './store/distributor.reducers';
import { StoreModule } from '@ngrx/store';



@NgModule({
  declarations: [
    DistributorListComponent,
    DistributorViewComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path:"",
        component: DistributorListComponent,
      },
      {
        path: ":id", component: DistributorViewComponent 
      }

    ]),
    PrimeNgModule,
    ReactiveFormsModule,
    SharedModule,
    DialogModule,
    StoreModule.forFeature("distributor",DistributorReducer),
    EffectsModule.forFeature([DistributorEffect]),
  ],
  exports: [RouterModule],
})
export class DistributorModule { }
