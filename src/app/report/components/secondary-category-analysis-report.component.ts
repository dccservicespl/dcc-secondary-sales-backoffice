import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Subject, takeUntil } from "rxjs";
import { ReportService } from "../report.service";

@Component({
  selector: "btn-secondary-category-analysis-report",
  template: `
    <button pButton icon="pi pi-download" (click)="ex.toggle($event)"></button>
    <p-overlayPanel #ex>
      <ng-template pTemplate="content1">
        <div [formGroup]="exportForm">
          <div class="flex-flex-column">
            <div class="flex flex-column">
              <label for="">Month<span class="text-red-500 ">*</span></label>
              <p-calendar
                class="mt-2 w-full"
                view="month"
                dateFormat="mm/yy"
                placeholder="Select Month"
                formControlName="monthYr"
              ></p-calendar>
            </div>
          </div>
          <div class="mt-3 flex-flex-column">
            <label for="">Zone<span class="text-red-500 ">*</span></label>
            <app-generic-master-dropdown
              [control]="exportForm.controls['companyZone'] | formControl"
              fieldType="zone"
              placeholder="Select Zone"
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
export class SecondaryCategoryAnalysisReportComponent {
  exportForm!: FormGroup;
  componentDestryoed$$!: Subject<boolean>;

  constructor(private fb: FormBuilder, public reportService: ReportService) {
    this.buildExportForm();
    this.componentDestryoed$$ = new Subject();
  }

  buildExportForm() {
    this.exportForm = this.fb.group({
      monthYr: [null, Validators.required],
      companyZone: [null, Validators.required],
    });
  }

  export(ex: any) {
    ex.hide();
    this.reportService
      .exportSecondaryCategoryAnalysisReport({
        ...this.exportForm.value,
      })
      .pipe(takeUntil(this.componentDestryoed$$))
      .subscribe();
  }

  ngOnDestroy() {
    this.componentDestryoed$$.next(true);
    this.componentDestryoed$$.complete();
  }
}
