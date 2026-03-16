import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BeatNameListComponent } from './components/beat-name-list/beat-name-list.component';
import { BeatPageComponent } from './page/beat-page/beat-page.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PrimeNgModule } from '../shared/primeng.module';
import { EffectsModule } from '@ngrx/effects';
import { BeatNameEffects } from './store/beat.effects';
import { StoreModule } from '@ngrx/store';
import { BeatReducer } from './store/beat.reducer';
import { SharedModule } from '@ojb/shared';




@NgModule({
  declarations: [
    BeatNameListComponent,
    BeatPageComponent,
  ],
  imports: [
    CommonModule,
    PrimeNgModule,
    RouterModule.forChild([
      {
        path: "",
        component: BeatPageComponent,
        children: [
          { path: "", component: BeatNameListComponent }
        ],
      },
    ]),
    ReactiveFormsModule,
    SharedModule,
    StoreModule.forFeature("beatName",BeatReducer),
    EffectsModule.forFeature([BeatNameEffects]),
  ],
})
export class BeatNameModule { }
