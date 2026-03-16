import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { ReportService } from '../report.service';
import { ApiService } from '@ojb/shared';

@Component({
  selector: "btn-ba-rank-report",
  template: `
  <button pButton icon="pi pi-download" (click)="ex.toggle($event)"></button>
  <p-overlayPanel #ex>
    <ng-template pTemplate="content1">
      <div [formGroup]="exportForm">
        <div class="flex-flex-column">
          <label for="">Month<span class="text-red-500 ">*</span></label>
          <p-calendar
            class="mt-2 w-full"
            view="month"
            dateFormat="yy-mm"
            placeholder="Select Month"
            formControlName="monthYr"
          ></p-calendar>
        </div>
        <div class="mt-3 flex-flex-column">
          <label for="">Zone<span class="text-red-500 ">*</span></label>
          <p-dropdown
            class="mt-2"
            placeholder="Select Company zone"
            [options]="companyZones"
            formControlName="companyZone"
            optionLabel="companyZone"
          ></p-dropdown>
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
export class BaRankReportComponent {

  exportForm!: FormGroup;
  companyZones!: any[];
  componentDestryoed$$!: Subject<boolean>;


  constructor(
    private fb: FormBuilder,
    public reportService: ReportService,
    private apiService: ApiService
  ) {
    this.buildExportForm();
    this.componentDestryoed$$ = new Subject();
  }

  ngOnInit() {
    this.apiService
      .callApi("/master/fetchAllCompanyZone", "get")
      .subscribe((res) => (this.companyZones = res.data));
    this.exportForm.valueChanges.subscribe((data) => console.log(data));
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
      .exportBaRankReport({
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
