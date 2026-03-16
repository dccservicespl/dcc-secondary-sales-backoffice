import { Component } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import {
  fadeInOnEnterAnimation,
  fadeInRightOnEnterAnimation,
  slideInRightOnEnterAnimation,
} from "angular-animations";

@Component({
  selector: "app-user-view",
  templateUrl: "./user-view.component.html",
  styleUrls: [
    "./user-view.component.scss",
    "../../../../assets/layout/styles/app/_forms.scss",
  ],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class UserViewComponent {
  userForm!: FormGroup;
  userTypes = ["MD", "NSM", "ZSM", "RSM", "ASM", "ASE", "BDE", "SO", "BA"];
  employmentTypes = ["Payroll", "Non Payroll"];

  constructor(private fb: FormBuilder) {}

  buildForm() {
    this.fb.group({
      fullName: [null],
      phoneNo: [null],
      userType: [""],
      employmentType: [""],
      reportingTo: [null],
      dateOfJoining: [null],
      salary: [null],
      addressLine1: [null],
      addressLine2: [null],
      city: [null],
      state: [null],
      country: [null],
      postalCode: [null],
    });
  }
}
