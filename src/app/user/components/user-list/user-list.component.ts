import { Component, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Subject } from "rxjs";

@Component({
  selector: "app-user-list",
  templateUrl: "./user-list.component.html",
  styleUrls: ["./user-list.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class UserListComponent implements OnInit, OnDestroy {
  users = [
    {
      fullName: "Rupayan",
      userType: "ADMIN",
      userCode: "BA75A532",
      outlet: "Disha Cosmetics",
      phoneNo: "4355643213",
      city: "Kolkata",
      state: "West Bengal",
      country: "IN",
      postalCode: "700012",
    },
    {
      fullName: "Nirjan Pakhira",
      userType: "BA",
      userCode: "BA75A532",
      outlet: "Disha Cosmetics",
      phoneNo: "4355643213",
      city: "Kharagpur",
      state: "West Bengal",
      country: "IN",
      postalCode: "721391",
    },

    {
      fullName: "Soma Mondal",
      userType: "BDE",
      userCode: "BA75A533",
      outlet: "Disha Cosmetics",
      phoneNo: "8901234567",
      city: "Asansol",
      state: "West Bengal",
      country: "IN",
      postalCode: "711243",
    },

    {
      fullName: "Binita Saha",
      userType: "SO",
      userCode: "BA75A534",
      outlet: "Disha Cosmetics",
      phoneNo: "9834567901",
      city: "Thane",
      state: "Mumbai",
      country: "IN",
      postalCode: "234567",
    },

    {
      fullName: "Somashree Das",
      userType: "ASM",
      userCode: "BA75A535",
      outlet: "Disha Cosmetics",
      phoneNo: "9007622022",
      city: "Sarojini Nagar",
      state: "Delhi",
      country: "IN",
      postalCode: "110789",
    },

    {
      fullName: "Tina Datta",
      userType: "BA",
      userCode: "BA75A536",
      outlet: "Disha Cosmetics",
      phoneNo: "9002345679",
      city: "Burdwan",
      state: "West Bengal",
      country: "IN",
      postalCode: "712345",
    },

    {
      fullName: "Puja Jaiswal",
      userType: "BA",
      userCode: "BA75A537",
      outlet: "Disha Cosmetics",
      phoneNo: "7908345678",
      city: "Kanpur",
      state: "Uttar Pradesh",
      country: "IN",
      postalCode: "890123",
    },

    {
      fullName: "Anita Aggarwal",
      userType: "SO",
      userCode: "BA75A538",
      outlet: "Disha Cosmetics",
      phoneNo: "89012323456",
      city: "Kolkata",
      state: "West Bengal",
      country: "IN",
      postalCode: "700987",
    },

    {
      fullName: "Priyanka Das",
      userType: "SO",
      userCode: "BA75A539",
      outlet: "Disha Cosmetics",
      phoneNo: "9007622223",
      city: "Kolkata",
      state: "West Bengal",
      country: "IN",
      postalCode: "700910",
    },

    {
      fullName: "Geetanjali Mishra",
      userType: "BA",
      userCode: "BA75A5310",
      outlet: "Disha Cosmetics",
      phoneNo: "9007622345",
      city: "Bhubaneshwar",
      state: "Orissa",
      country: "IN",
      postalCode: "750017",
    },

    {
      fullName: "Geeta Das",
      userType: "BA",
      userCode: "BA75A5311",
      outlet: "Disha Cosmetics",
      phoneNo: "9007634567",
      city: "Kolkata",
      state: "West Bengal",
      country: "IN",
      postalCode: "700159",
    },
  ];

  userTypes = ["MD", "NSM", "ZSM", "RSM", "ASM", "ASE", "BDE", "SO", "BA"];
  outlets = [
    "Disha Cosmetics",
    "Shaya by CaratLane, Kolkata",
    "Oriflame Cosmetic Products",
  ];
  filters!: FormGroup;
  selectedFilters!: any[];
  componentDestroyed$$!: Subject<boolean>;

  constructor(private fb: FormBuilder) {
    this.selectedFilters = [];
    this.buildFilterForm();
    this.componentDestroyed$$ = new Subject();
  }

  ngOnInit(): void {}

  buildFilterForm() {
    this.filters = this.fb.group({
      name: [null],
      userType: [null],
      userCode: [null],
      outlet: [null],
    });
  }

  patchSelectedFilters(opControl: any) {
    opControl.hide();
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
  }

  clearFilter(filter: any) {
    this.filters.reset({ ...this.filters.value, [filter.key]: null });
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
  }
  clearFilters() {
    this.filters.reset();
    this.selectedFilters = [];
  }
  getSelectedFilters(formValues: any) {
    return Object.keys(formValues)
      .filter((item) => formValues[item] !== null)
      .map((item) => ({ key: item, value: formValues[item] }));
  }
  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
}
