import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ApiService } from "@ojb/shared";
import { Subject, takeUntil } from "rxjs";
import { ReportService } from "../report.service";

@Component({
  selector: "btn-attendance-report",
  template: `
    <button
      pButton
      icon="pi pi-download"
      [routerLink]="['/reports', reportType]"
    ></button>
    <p-overlayPanel #ex>
      <ng-template pTemplate="content1">
        <div [formGroup]="exportForm">
          <div class="flex flex-column">
            <label for=""
              >Report Type<span class="text-red-500 ">*</span></label
            >
            <p-dropdown
              class="mt-2 w-full"
              placeholder="Select Report Type"
              formControlName="rprtType"
              [options]="['Summary', 'Details']"
            ></p-dropdown>
          </div>
          <div class="mt-2 flex-flex-column">
            <div class="flex flex-column">
              <label for="">Month<span class="text-red-500 ">*</span></label>
              <p-calendar
                class="mt-2 w-full"
                placeholder="Choose Month"
                formControlName="yearMonth"
                view="month"
                dateFormat="mm/yy"
              ></p-calendar>
            </div>
          </div>

          <div class="mt-3 flex-flex-column">
            <label for="">Zone<span class="text-red-500 ">*</span></label>
            <app-generic-master-dropdown
              [control]="exportForm.controls['companyZone'] | formControl"
              fieldType="zone"
              placeholder="Select zone"
            >
            </app-generic-master-dropdown>
          </div>
          <div class="mt-5 w-full">
            <p-button
              label="Apply"
              class="mt-4 w-full"
              styleClass="w-full"
              (click)="export(ex)"
              [disabled]="!exportForm.valid"
              label="Export"
            ></p-button>
          </div>
        </div>
      </ng-template>
    </p-overlayPanel>
  `,
})
export class AttendanceReportComponent {
  exportForm!: FormGroup;
  componentDestryoed$$!: Subject<boolean>;
  companyZones!: any[];
  reportType = "ATTENDANCE_SUMMARY";

  constructor(
    private fb: FormBuilder,
    public reportService: ReportService,
    private apiService: ApiService
  ) {
    this.buildExportForm();
    this.componentDestryoed$$ = new Subject();
    this.companyZones = [];
  }
  ngOnInit() {
    this.apiService
      .callApi("/master/fetchAllCompanyZone", "get")
      .subscribe((res) => (this.companyZones = res.data));
  }

  buildExportForm() {
    this.exportForm = this.fb.group({
      rprtType: [null, Validators.required],
      yearMonth: [null, Validators.required],
      companyZone: [null, Validators.required],
    });
  }

  export(ex: any) {
    // console.log(this.exportForm.value);
    // ex.hide();
    // this.reportService
    //   .exportAttendance({
    //     ...this.exportForm.value,
    //   })
    //   .pipe(takeUntil(this.componentDestryoed$$))
    //   .subscribe();
  }

  ngOnDestroy() {
    this.componentDestryoed$$.next(true);
    this.componentDestryoed$$.complete();
  }
}
