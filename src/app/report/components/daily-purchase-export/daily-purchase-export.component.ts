import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Subject, takeUntil } from "rxjs";
import { ReportService } from "../../report.service";

@Component({
  selector: "btn-daily-purchase-export",
  templateUrl: "./daily-purchase-export.component.html",
  styleUrls: ["./daily-purchase-export.component.scss"],
})
export class DailyPurchaseExportComponent {
  exportForm!: FormGroup;
  componentDestryoed$$!: Subject<boolean>;

  constructor(private fb: FormBuilder, public reportService: ReportService) {
    this.buildExportForm();
    this.componentDestryoed$$ = new Subject();
  }

  buildExportForm() {
    this.exportForm = this.fb.group({
      fromDate: [null, Validators.required],
      toDate: [null, Validators.required],
      zone: [null, Validators.required],
      activity: [null],
      outlet: [null],
      stockStatus: [null],
    });
  }

  export(ex: any) {
    ex.hide();
    this.reportService
      .exportDailyPurchaseSale({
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
