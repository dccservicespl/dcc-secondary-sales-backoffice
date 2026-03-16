import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { SharedModule } from "@ojb/shared";
import { PrimeNgModule } from "../shared/primeng.module";
import { CounterAddComponent } from "./components/counter-add/counter-add.component";
import { CounterListComponent } from "./components/counter-list/counter-list.component";
import { PageComponent } from "./page/page/page.component";
import { CounterEffect } from "./store/counter.effects";
import { CounterReducer } from "./store/counter.reducers";

@NgModule({
  declarations: [PageComponent, CounterListComponent, CounterAddComponent],
  imports: [
    CommonModule,
    PrimeNgModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: CounterListComponent },
          { path: ":id", component: CounterAddComponent },
        ],
      },
    ]),
    ReactiveFormsModule,
    SharedModule,
    StoreModule.forFeature("outlet", CounterReducer),
    EffectsModule.forFeature([CounterEffect]),
  ],
})
export class CounterModule {}
