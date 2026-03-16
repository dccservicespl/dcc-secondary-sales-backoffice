import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { ApiService, components } from "@ojb/shared";
import { Observable } from "rxjs";
import { fromActivityActions } from "../../store/activity.actions";
import { selectCurrentActivities } from "../../store/activity.selectors";

@Component({
  selector: "app-activity-view",
  templateUrl: "./activity-view.component.html",
  styleUrls: ["./activity-view.component.scss"],
})
export class ActivityViewComponent {
  activities$!: Observable<components["schemas"]["UserActivityRegisterVo"][]>;

  activityDate: string | null;
  userId: string | null;
  outletId: string | null;
  fullName: string | null;

  constructor(
    private store: Store,
    private activatedRoute: ActivatedRoute,
    public apiService: ApiService
  ) {
    this.activityDate = null;
    this.userId = null;
    this.outletId = null;
    this.fullName = null;
    this.activities$ = this.store.select(selectCurrentActivities);
  }

  ngOnInit() {
    this.activityDate =
      this.activatedRoute.snapshot.paramMap.get("activityDate");
    this.userId = this.activatedRoute.snapshot.paramMap.get("userId");
    this.outletId = this.activatedRoute.snapshot.paramMap.get("outletId");
    this.fullName = this.activatedRoute.snapshot.paramMap.get("fullName");

    if (this.activityDate && this.outletId && this.userId)
      this.store.dispatch(
        fromActivityActions.fetchUserActivity({
          payload: {
            activityDate: this.activityDate || undefined,
            userId: Number(this.userId || undefined),
            outlet: Number(this.outletId || undefined),
          },
        })
      );
  }
}
