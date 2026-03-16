import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeRequestListComponent } from './component/change-request-list/change-request-list.component';
import { PageComponent } from './page/page/page.component';
import { RouterModule, RouterOutlet } from '@angular/router';
import { compose, StoreModule } from '@ngrx/store';
import { SharedModule } from "@ojb/shared";
import { PrimeNgModule } from '../shared/primeng.module';
import { ChangeRequestEffect } from './store/change-request.effects';
import { ChangeRequestReducer } from './store/change-request.reducers';
import { EffectsModule } from '@ngrx/effects';
import { ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';



@NgModule({
  declarations: [
    ChangeRequestListComponent,
    PageComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path:"",
        component:PageComponent,
        children: [
          {path:"",component:ChangeRequestListComponent}
        ],
      },
    ]),
    SharedModule,
    PrimeNgModule,
    StoreModule.forFeature("changeRequest", ChangeRequestReducer),
    EffectsModule.forFeature([ChangeRequestEffect]),
    ReactiveFormsModule,
    DialogModule,
  ]
})

export class ChangeRequestModule { }
