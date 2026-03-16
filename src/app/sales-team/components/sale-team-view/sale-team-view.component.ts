import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { components, fromRootActions } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Observable, Subject } from "rxjs";
import { fromStActions } from "../../store/st.action";
import { selectCurrentSt } from "../../store/st.selectors";
import { log } from "console";

@Component({
  selector: "app-sale-team-view",
  templateUrl: "./sale-team-view.component.html",
  styleUrls: [
    "./sale-team-view.component.scss",
    "../../../../assets/layout/styles/app/_forms.scss",
  ],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class SaleTeamViewComponent {
  id!: string | null;
  userForm!: FormGroup;
  _selectedUserPriority!: number | undefined;
  _selectedPriorUserType!: components["schemas"]["UserTypeVo"] | null;
  _searchReporingManagerPayload!: components["schemas"]["UserSearchInputVo"];

  currentSt$!: Observable<components["schemas"]["UserDetailsVo"]>;
  componentDestroyed$$!: Subject<boolean>;
  constructor(
    private fb: FormBuilder,
    private store: Store,
    private router: ActivatedRoute
  ) {
    // this._selectedUserPriority = 10;
    this._selectedPriorUserType = null;
    this.buildForm();
    this._searchReporingManagerPayload = { page: 1 };
    this.componentDestroyed$$ = new Subject();

    this.currentSt$ = this.store.select(selectCurrentSt);
    this.id = null;
  }
  ngOnInit(): void {
    this.id = this.router.snapshot.paramMap.get("id");
    if (this.router.snapshot.paramMap.get("id") !== "add") {
      this.store.dispatch(
        fromStActions.fetchCurrentSt({
          id: this.router.snapshot.paramMap.get("id") || "",
        })
      );
      this.currentSt$.pipe().subscribe((data) => this.patchUserForm(data));
    }
    this.store.dispatch(fromRootActions.loadStates({ countryId: "IN" }));
  }
  patchUserForm(data: components["schemas"]["UserDetailsVo"]) {
    console.log(data);
    this.userForm.patchValue({
      ...data,
      reportingToDesignation: data.reportingTo?.userType,
    });
    this._selectedUserPriority = data.userType?.userPriority;
    console.log("check userPriority----> ", this._selectedUserPriority);
  }

  patchStateSuggestions() {}
  buildForm() {
    this.userForm = this.fb.group({
      id: [null],
      fullName: [null, Validators.required],
      userType: [null, Validators.required],
      contactNumber: [null, [Validators.required]],
      employeeType: [null],
      companyZone: [null, Validators.required],
      productDivision: [null, Validators.required],
      reportingToDesignation: [null, Validators.required],
      reportingTo: [null, Validators.required],
      state: [null, Validators.required],
      dateOfJoining: [null, Validators.required],
      hq: [null],
      salary: [null],
      beat: [[]],
    });
  }

  handleUserTypeSelectionEvent($event: any) {
    this._selectedUserPriority = $event.userPriority;
  }

  handlePriorUserSelection($event: any) {
    this._selectedPriorUserType = $event?.id;
  }

  saveOrUpdate() {
    console.log(this.userForm.value);
    this.store.dispatch(fromStActions.save({ payload: this.userForm.value }));
  }

  ngOnDestroy() {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
}
