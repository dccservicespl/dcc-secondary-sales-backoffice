import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { ReportService } from '../report.service';
import { ApiService } from '@ojb/shared';

@Component({
  selector: 'app-distributor-report',
  template: `
  <button pButton icon="pi pi-download" (click)="ex.toggle($event)"></button>
    <p-overlayPanel #ex>
      <ng-template pTemplate="content1">
        <div [formGroup]="exportForm">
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
export class DistributorReportComponent {

  exportForm! : FormGroup;
  componentDestryoed$$!: Subject<boolean>;
  companyZones!: any[];

  constructor(private fb: FormBuilder,
    public reportService: ReportService,
    private apiService: ApiService){
    
    this.buildExportForm();
    this.componentDestryoed$$ = new Subject();
    this.companyZones = [];

  }

  ngOnInit() {
    this.apiService
      .callApi("/master/fetchAllCompanyZone", "get")
      .subscribe((res) => (this.companyZones = res.data));
  }

  buildExportForm(){
    this.exportForm = this.fb.group({
      companyZone : [null, Validators.required],
    })
  }

  export(ex :any){
    console.log("click Event ",this.exportForm.value);
    console.log(this.exportForm.value);
    ex.hide();
    this.reportService
      .exportDistributor({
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
