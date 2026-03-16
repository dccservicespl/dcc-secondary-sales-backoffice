import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { components, fromRootActions } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { fromDistributorAction } from "../../store/distributor.actions";

@Component({
  selector: "app-distributor-view",
  templateUrl: "./distributor-view.component.html",
  styleUrls: ["./distributor-view.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class DistributorViewComponent implements OnInit {
  id!: string | null;
  distributorForm!: FormGroup;
  _selectedPriorUserType!: components["schemas"]["UserTypeVo"] | null;
  _searchReporingManagerPayload!: components["schemas"]["UserSearchInputVo"];
  _selectedUserPriority!: number;

  constructor(
    private router: ActivatedRoute,
    private store: Store,
    private fb: FormBuilder
  ) {
    this.id = null;
    this.builDistributorForm();
    this._selectedPriorUserType = null;
    this._searchReporingManagerPayload = { page: 1 };
    this._selectedUserPriority = 10;
  }
  ngOnInit(): void {
    this.id = this.router.snapshot.paramMap.get("id");
    this.store.dispatch(fromRootActions.loadStates({ countryId: "IN" }));
  }

  builDistributorForm() {
    this.distributorForm = this.fb.group({
      id: [null],
      userId: [null, Validators.required],
      userIds: [],
      userType: [null, Validators.required],
      distributorName: [null, Validators.required],
      contactNumber: [
        null,
        [Validators.minLength(10), Validators.maxLength(10)],
      ],
      address: [null, Validators.required],
      region: [null, Validators.required],
      companyZone: [null, Validators.required],
      pinCode: [null],
      stockist: [null],
      creditDu: [null],
      gstin: [null],
      pan: [null],
    });
  }

  handleUserTypeSelectionEvent($event: any) {
    this._selectedUserPriority = $event.userPriority;
  }

  handlePriorUserSelection($event: any) {
    this._selectedPriorUserType = $event?.id;
  }

  saveOrUpdate() {
    const userIds = [];
    userIds.push(this.distributorForm.value?.userId?.id);
    this.distributorForm.value.userIds = userIds;
    this.store.dispatch(
      fromDistributorAction.save({
        payload: {
          ...this.distributorForm.value,
        },
      })
    );
  }
}
