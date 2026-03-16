import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { SharedModule } from "@ojb/shared";
import { DialogModule } from "primeng/dialog";
import { PrimeNgModule } from "../shared/primeng.module";
import { BaListComponent } from "./components/ba-list/ba-list.component";
import { BaViewComponent } from "./components/ba-view/ba-view.component";
import { OutletDialogComponent } from "./components/outlet-dialog.component";
import { PageComponent } from "./page/page/page.component";
import { BaEffects } from "./store/ba.effects";
import { BaReducer } from "./store/ba.reducers";

@NgModule({
  declarations: [
    PageComponent,
    BaListComponent,
    BaViewComponent,
    OutletDialogComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: BaListComponent },
          { path: ":id", component: BaViewComponent },
        ],
      },
    ]),
    SharedModule,
    PrimeNgModule,
    StoreModule.forFeature("ba", BaReducer),
    EffectsModule.forFeature([BaEffects]),
    ReactiveFormsModule,
    DialogModule,
  ],
})
export class BaModule {}
