import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TourPlanComponent } from './component/tour-plan/tour-plan.component';
import { TourplanPageComponent } from './page/tourplan-page/tourplan-page.component';
import { PrimeNgModule } from '../shared/primeng.module';
import { RouterModule } from '@angular/router';
import { SharedModule } from "@ojb/shared";
import { ReactiveFormsModule } from '@angular/forms';
import { TourplanViewComponent } from './component/tourplan-view/tourplan-view.component';
import { DialogModule } from 'primeng/dialog';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { TourPlanEffects } from './store/tourPlane.effects';
import { TourPlanReducer } from './store/tourPlan.reducers';
import { InputSwitchModule } from 'primeng/inputswitch';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';

@NgModule({
  declarations: [
    TourPlanComponent,
    TourplanPageComponent,
    TourplanViewComponent,
  ],
  imports: [
    CommonModule,
    PrimeNgModule,
    InputSwitchModule,
    RouterModule.forChild([
      {
        path: "",
        component: TourplanPageComponent,
        children: [
          { path: "", component: TourPlanComponent },
          { path: ":id", component:TourplanViewComponent },
        ],
      },
    ]),
    ReactiveFormsModule,
    SharedModule,
    DialogModule,
    StoreModule.forFeature("tourPlan", TourPlanReducer),
    EffectsModule.forFeature([TourPlanEffects]),
    ConfirmDialogModule, 
    ButtonModule, 
    ToastModule,
  ],
})
export class TourplanModule { }
