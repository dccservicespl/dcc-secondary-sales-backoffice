import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { components } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { ConfirmationService } from "primeng/api";
import { Observable } from "rxjs";
import { selectCurrentBeatRequest } from "../../store/beat-change.selectors";
import { fromBeatChangeAction } from "../../store/beat-change.action";

@Component({
  selector: "app-beat-change-request-view",
  templateUrl: "./beat-change-request-view.component.html",
  styleUrls: ["./beat-change-request-view.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class BeatChangeRequestViewComponent {
  beatReq!: Observable<components["schemas"]["BeatChangeReqVo"]>;
  remarks?: string;
  // lastLog$: Observable<components["schemas"]["BeatChangeReqVo"] | null>;

  constructor(
    private store: Store,
    private activatedRoute: ActivatedRoute,
    private confirmService: ConfirmationService
  ) {
    this.beatReq = this.store.select(selectCurrentBeatRequest);
    this.remarks = undefined;
  }

  ngOnInit() {
    if (this.activatedRoute.snapshot.paramMap.get("id")) {
      this.store.dispatch(
        fromBeatChangeAction.fetchCurrentBeatChange({
          id: this.activatedRoute.snapshot.paramMap.get("id") || "",
        })
      );
    }
  }

  updateBeatDetails(
    beatRequest: components["schemas"]["BeatChangeReqApproval"],
    status: string
  ) {
    this.store.dispatch(
      fromBeatChangeAction.updateBeatChangeStatus({
        payload: {
          beatChangeReqVo: beatRequest,
          planStatus: status,
          userType: localStorage.getItem("type") || undefined,
          remarks: this.remarks,
        },
      })
    );
  }

  approvalConfirmation(
    beatRequest: components["schemas"]["BeatChangeReqApproval"],
    status: string
  ) {
    this.confirmService.confirm({
      header: "Approval Confirmation",
      message: "Are you sure to Approve the Beat Change Request?",
      acceptIcon: "none",
      rejectIcon: "none",
      rejectButtonStyleClass: "p-button-secondary",
      accept: () => this.updateBeatDetails(beatRequest, status),
      // accept: () => {
      //   this.updateBeatDetails(stock, status),
      //   this.confirmService.close();
      // }
    });
  }

  rejectionConfirmation(
    beatRequest: components["schemas"]["BeatChangeReqApproval"],
    status: string
  ) {
    this.confirmService.confirm({
      header: "Approval Confirmation",
      message: "Are you sure to Reject the Beat Change Request?",
      acceptIcon: "none",
      rejectIcon: "none",
      rejectButtonStyleClass: "p-button-secondary",
      accept: () => this.updateBeatDetails(beatRequest, status),
      // accept: () =>{
      //   this.updateBeatDetails(stock, status),
      //   this.confirmService.close();
      // }
    });
  }

  ngOnDestroy() {
    this.store.dispatch(
      fromBeatChangeAction.resetBeatChangeRequestDetailsStore()
    );
  }
}
