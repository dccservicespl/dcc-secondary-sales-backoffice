import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Subject, takeUntil } from "rxjs";
import { ReportService } from "../../report.service";

@Component({
  selector: "btn-ba-performance-report",
  templateUrl: "./ba-performance-report.component.html",
  styleUrls: ["./ba-performance-report.component.scss"],
})
export class BaPerformanceReportComponent {
  exportForm!: FormGroup;
  componentDestryoed$$!: Subject<boolean>;

  constructor(private fb: FormBuilder, public reportService: ReportService) {
    this.buildExportForm();
    this.componentDestryoed$$ = new Subject();
  }

  buildExportForm() {
    this.exportForm = this.fb.group({
      month: [null, Validators.required],
      zone: [null, Validators.required],
    });
  }

  export(ex: any) {
    ex.hide();
    this.reportService
      .exportBaPerformance({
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
