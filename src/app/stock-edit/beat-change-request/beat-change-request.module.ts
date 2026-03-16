import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BeatChangeRequestComponent } from './components/beat-change-request/beat-change-request.component';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { StoreModule } from '@ngrx/store';
import { BeatChangeReducer } from './store/beat-change.reducer';
import { EffectsModule } from '@ngrx/effects';
import { BeatChangeEffects } from './store/beat-change.effects';
import { ReactiveFormsModule } from '@angular/forms';
import { PrimeNgModule, SharedModule } from '@ojb/shared';
import { TagModule } from 'primeng/tag';
import { PaginatorModule } from 'primeng/paginator';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { BeatChangeRequestViewComponent } from './components/beat-change-request-view/beat-change-request-view.component';



@NgModule({
  declarations: [
    BeatChangeRequestComponent,
    BeatChangeRequestViewComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: "",
        component: BeatChangeRequestComponent ,
      },
      {
        path:":id",
        component: BeatChangeRequestViewComponent ,
      }
    ]),
    ButtonModule,
    TableModule,
    ReactiveFormsModule,
    SharedModule,
    TagModule,
    PaginatorModule,
    OverlayPanelModule,
    PrimeNgModule,
    StoreModule.forFeature("beatChange",BeatChangeReducer),
    EffectsModule.forFeature([BeatChangeEffects]),
  ]
})
export class BeatChangeRequestModule { }
