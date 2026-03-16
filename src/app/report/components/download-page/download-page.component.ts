import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { ApiService } from "@ojb/shared";
import * as moment from "moment";
import { Loading } from "notiflix";
import {
  Subject,
  catchError,
  delay,
  map,
  mergeMap,
  retry,
  takeUntil,
  tap,
  throwError,
} from "rxjs";
import { ReportService, ReportType } from "../../report.service";
import { DatePipe } from "@angular/common";

@Component({
  selector: "app-download-page",
  templateUrl: "./download-page.component.html",
  styleUrls: ["./download-page.component.scss"],
  providers: [DatePipe],
})
export class DownloadPageComponent {
  downloadForm: FormGroup = new FormGroup({});
  exportForm: FormGroup = new FormGroup({});
  companyZones = [];
  results = [];

  reportType: ReportType;
  componentDestroyed$$ = new Subject();
  activeOptions = [
    { label: "Active", value: true },
    { label: "Inactive", value: false },
  ];

  constructor(
    private service: ReportService,
    private fb: FormBuilder,
    private apiService: ApiService,
    private activatedRoute: ActivatedRoute,
    public reportService: ReportService,
    private datePipe: DatePipe
  ) {
    this.reportType = this.activatedRoute.snapshot.paramMap.get(
      "reportType"
    ) as any;

    console.log("this.reportType -->> ", this.reportType);

    this.buildForm();
    this.buildExportForm();
  }

  buildForm() {
    this.downloadForm = this.fb.group({
      yearMonth: [null, Validators.required],
      zone: [null, Validators.required],
      status: [null, Validators.required],
    });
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

  ngOnInit() {
    if (
      this.reportType === "OUTLET" ||
      this.reportType === "USER" ||
      this.reportType === "DISTRIBUTOR"
    )
      this.downloadForm.controls["yearMonth"].clearValidators();
    if (this.reportType != "COUNTER_STOCK") {
      this.downloadForm.controls["status"].clearValidators();
    }

    this.search().pipe(takeUntil(this.componentDestroyed$$)).subscribe();
  }

  search() {
    return this.service.search({ reportType: this.reportType as any }).pipe(
      map((res) => {
        this.results = res.data;
        return res.data;
      }),
      tap((res) => {
        console.log(res);
        const responseList = res.filter(
          (e: any) => e.generationStatus === "GENERATING"
        );
        if (responseList.length > 0) {
          throw new Error("error");
        }
      }),
      catchError((err) => throwError(() => err)),
      retry({ delay: 10000 })
    );
  }
  triggerSearch() {
    this.search().subscribe();
  }
  trigger(ex: any) {
    ex.hide();
    Loading.circle("Generating...");
    this.service
      .triggerGeneration({
        reportType: this.reportType,
        yearMonth: this.downloadForm.value.yearMonth
          ? moment(this.downloadForm.value.yearMonth).format("YYYY-MM")
          : undefined,
        zone: this.downloadForm.value.zone?.id,
        status: this.downloadForm.value.status,
      })
      .pipe(
        takeUntil(this.componentDestroyed$$),
        tap((_) => this.downloadForm.reset()),
        delay(5000),
        mergeMap((res) => {
          Loading.remove();
          return this.search();
        })
      )
      .subscribe();
  }

  triggerSalePurchase(ex: any) {
    ex.hide();
    Loading.circle("Generating...");
    const payload = this.exportForm.value;
    payload.reportType = "SALE_PURCHASE";
    payload.zone = this.exportForm.value.zone?.id;
    (payload.stockStatus = [
      "Submitted",
      "Admin Approved",
      "Sale Return",
      "Purchase Return",
    ]),
      (payload.fromDate = this.datePipe.transform(
        payload.fromDate,
        "YYYY-MM-dd"
      ));
    payload.toDate = this.datePipe.transform(payload.toDate, "YYYY-MM-dd");
    if (this.exportForm.value.outlet?.id) {
      payload.outlet = this.exportForm.value.outlet?.id;
    }

    console.log(payload);
    // return
    this.service
      .triggerGenerationSalePurchase(
        payload
        //   {
        //   reportType: this.reportType,
        //   yearMonth: this.downloadForm.value.yearMonth
        //     ? moment(this.downloadForm.value.yearMonth).format("YYYY-MM")
        //     : undefined,
        //   zone: this.downloadForm.value.zone?.id,
        // }
      )
      .pipe(
        takeUntil(this.componentDestroyed$$),
        tap((_) => this.exportForm.reset()),
        delay(5000),
        mergeMap((res) => {
          Loading.remove();
          return this.search();
        })
      )
      .subscribe();
  }

  download(link: string) {
    this.service.downloadFromLink(link);
  }

  ngOndestroy() {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
}
