import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Store } from "@ngrx/store";
import { fadeInOnEnterAnimation } from "angular-animations";
import { fromOutletActions } from "../../store/counter.actions";
import { ActivatedRoute } from "@angular/router";
import { Observable } from "rxjs";
import {
  selectOutletDetailsById,
  selectTypedOutlet,
} from "../../store/counter.selectors";
import { components } from "@ojb/shared";

@Component({
  selector: "app-counter-add",
  templateUrl: "./counter-add.component.html",
  styleUrls: [
    "./counter-add.component.scss",
    "../../../../assets/layout/styles/app/_forms.scss",
  ],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class CounterAddComponent {
  id!: string | null;
  addForm!: FormGroup;
  _outletDetails$!: Observable<any>;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private router: ActivatedRoute
  ) {
    this.buildAddForm();
    this.id = null;
    this._outletDetails$ = this.store.select(selectTypedOutlet);
  }

  ngOnInit() {
    this.id = this.router.snapshot.paramMap.get("id");
    if (this.router.snapshot.paramMap.get("id") !== "add") {
      this.store.dispatch(
        fromOutletActions.findOutletById({
          id: this.router.snapshot.paramMap.get("id") || "",
        })
      );
      this._outletDetails$.pipe().subscribe((data) => {
        this.patchOutletForm({
          ...data,
          id: Number(this.router.snapshot.paramMap.get("id")) || 0,
        });
      });
    }
  }

  buildAddForm() {
    this.addForm = this.fb.group({
      outletName: [null, Validators.required],
      outletCode: [null],
      outletType: [null, Validators.required],
      outletChannel: [null, Validators.required],
      distributorName: [null],
      marketName: [null],
      beatName: [null],
      division: [null, Validators.required],
      zone: [null, Validators.required],
      ownerFullName: [null],
      ownerContactNumber: [null],
      address: [null],
      city: [null],
      region: [null],
      pin: [null],
      latitude: [null],
      longitude: [null],
    });
  }

  createOrUpdate() {
    // this.store.dispatch(
    //   fromOutletActions.create({ formData: this.addForm.value })
    // );
    const formValue = this.addForm.value;
    if (this.id && this.id !== "add") {
      // it's an update
      formValue.id = Number(this.id);
    }
    this.store.dispatch(fromOutletActions.create({ formData: formValue }));
  }
  patchOutletForm(data: components["schemas"]["OutletVo"]) {
    this.addForm.patchValue({
      ...data,
      outletType: data.outletTypeObj,
      outletChannel: data.outletChanelObj,
      division: data.productDiv,
      zone: data.companyZoneObj,
      region: data.regionName ?? null,
      marketName: data.market,
      ownerFullName: data.ownerFullName,
      ownerContactNumber: data.ownerContactNumber,
      address: data.address,
      pin: data.pin,
    });
  }
}

