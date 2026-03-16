import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { components, fromRootActions } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { find } from "lodash";
import { Observable } from "rxjs";
import { fromBaActions } from "../../store/ba.actions";
import { selectCurrentBa } from "../../store/ba.selectors";

@Component({
  selector: "app-ba-view",
  templateUrl: "./ba-view.component.html",
  styleUrls: [
    "./ba-view.component.scss",
    "../../../../assets/layout/styles/app/_forms.scss",
  ],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class BaViewComponent implements OnInit {
  id!: string | null;
  userForm!: FormGroup;
  _selectedUserPriority!: number | undefined;
  _selectedPriorUserType!: components["schemas"]["UserTypeVo"] | null;
  _searchReporingManagerPayload!: components["schemas"]["UserSearchInputVo"];
  currentBa$!: Observable<components["schemas"]["UserDetailsVo"]>;
  outletAssociationModalVisibility!: boolean;
  _currentSelectedOutlet: any;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private router: ActivatedRoute
  ) {
    this._selectedUserPriority = 0;
    this._selectedPriorUserType = null;
    this.buildForm();
    this._searchReporingManagerPayload = { page: 1 };
    this.currentBa$ = this.store.select(selectCurrentBa);
    this.id = null;
    this.outletAssociationModalVisibility = false;
  }
  ngOnInit(): void {
    this.id = this.router.snapshot.paramMap.get("id");
    if (this.router.snapshot.paramMap.get("id") !== "add") {
      this.store.dispatch(
        fromBaActions.fetchCurrentBa({
          id: this.router.snapshot.paramMap.get("id") || "",
        })
      );
      this.currentBa$.pipe().subscribe((data) => {
        this.patchUserForm({
          ...data,
          id: Number(this.router.snapshot.paramMap.get("id")) || 0,
        });
      });
    }
    this.store.dispatch(fromRootActions.loadStates({ countryId: "IN" }));
  }
  patchUserForm(data: components["schemas"]["UserDetailsVo"]) {
    this.userForm.patchValue({
      ...data,
      assotiateOutlet: data.assotiateOutlet,
      reportingToDesignation: data.reportingTo?.userType,
      reportingTo: data.reportingTo,
      userCode: data.userCred?.username?.split("@")[0],
    });
    this._selectedUserPriority = data.userType?.userPriority;
    this._selectedPriorUserType = data.reportingTo?.userType || {};
  }

  patchStateSuggestions() {}
  buildForm() {
    this.userForm = this.fb.group({
      id: [null],
      userCode: [null, Validators.required],
      fullName: [null, Validators.required],
      userType: [null, Validators.required],
      contactNumber: [
        null,
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
        ],
      ],
      aadhar: [null],
      pan: [null],
      bankName: [null],
      bankBranchName: [null],
      bankAccountNo: [null],
      ifscCode: [null],
      employeeType: [null, Validators.required],
      companyZone: [null, Validators.required],
      productDivision: [null, Validators.required],
      assotiateOutlet: [[]],
      reportingToDesignation: [null, Validators.required],
      reportingTo: [null, Validators.required],
      state: [null, Validators.required],
      dateOfJoining: [null, Validators.required],
      salary: [null],
    });
  }

  handleUserTypeSelectionEvent($event: any) {
    this._selectedUserPriority = $event.userPriority;
  }

  handlePriorUserSelection($event: any) {
    this._selectedPriorUserType = $event;
    this._searchReporingManagerPayload = {
      ...this._searchReporingManagerPayload,
      userType: Number(this._selectedPriorUserType?.userType),
    };
  }

  saveOrUpdate() {
    this.store.dispatch(
      fromBaActions.save({
        payload: {
          ...this.userForm.value,
          assotiateOutlet: this.userForm.value.assotiateOutlet,
        },
      })
    );
  }

  openAssociationModal = () => {
    this.outletAssociationModalVisibility = true;
  };

  closeAssociationModal = () => {
    this.outletAssociationModalVisibility = false;
  };
  handleOutletSelection = (event: any) => {
    let match = find(event.value, { id: event.itemValue.id });
    if (match) {
      this._currentSelectedOutlet = event.itemValue;
      this.store.dispatch(
        fromBaActions.loadOutletAssociations({ id: event.itemValue?.id || 0 })
      );
      this.openAssociationModal();
    }
  };
}
