import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { SharedModule } from "@ojb/shared";
import { PrimeNgModule } from "../shared/primeng.module";
import { ActivityListComponent } from "./components/activity-list/activity-list.component";
import { ActivityTimelineComponent } from "./components/activity-timeline/activity-timeline.component";
import { ActivityViewComponent } from "./components/activity-view/activity-view.component";
import { PageComponent } from "./page/page/page.component";
import { ActivityEffects } from "./store/activity.effects";
import { ActivityReducer } from "./store/activity.reducers";
import { ActivityService } from "./store/activity.service";

@NgModule({
  declarations: [
    PageComponent,
    ActivityListComponent,
    ActivityViewComponent,
    ActivityTimelineComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: ActivityListComponent },
          {
            path: ":fullName/:activityDate/:userId/:outletId",
            component: ActivityViewComponent,
          },
        ],
      },
    ]),
    PrimeNgModule,
    SharedModule,
    ReactiveFormsModule,
    StoreModule.forFeature("activity", ActivityReducer),
    EffectsModule.forFeature([ActivityEffects]),
  ],
})
export class ActivityModule {}
