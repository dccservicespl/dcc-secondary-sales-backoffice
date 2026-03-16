import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";
import * as moment from "moment";
import { Loading } from "notiflix";
import { MessageService } from "primeng/api";
import { catchError, map } from "rxjs";

export type ReportType = components["schemas"]["ReportRegistry"]["reportType"];
@Injectable({ providedIn: "root" })
export class ReportService {
  activities = ["Purchase", "Sale"];
  constructor(
    private apiService: ApiService,
    private messageService: MessageService
  ) {}

  triggerGeneration(payload: components["schemas"]["ReportInputDto"]) {
    return this.apiService.callApi("/api/v2/report", "post", {
      content: { "application/json": payload },
    });
  }

  triggerGenerationSalePurchase(payload: components["schemas"]["PurchaseRecordExcelExportInputDto"]) {
    return this.apiService.callApi("/api/v2/report/salePurchase", "post", {
      content: { "application/json": payload },
    });
  }

  search(payload: components["schemas"]["ReportRegistry"]) {
    return this.apiService.callApi("/api/v2/report/search", "post", {
      content: { "application/json": payload },
    });
  }
  exportDailyPurchaseSale(prePayload: any) {
    Loading.pulse();
    const payload: components["schemas"]["PurchaseRecordExcelExportInputDto"] =
      {
        activity: prePayload.activity,
        fromDate: moment(prePayload.fromDate).format("YYYY-MM-DD"),
        toDate: moment(prePayload.toDate).format("YYYY-MM-DD"),
        outlet: prePayload.outlet?.id,
        stockStatus: ["Submitted", prePayload.activity + " " + "Return"],
        zone: prePayload.zone?.id,
      };
    return this.apiService
      .downloadFileRequest("/api/report/purchaseSale", "post", payload)
      .pipe(
        map((res) => {
          this.downloadExcel(
            res,
            `${payload.activity}_report_${payload.fromDate}_${payload.toDate}.xlsx`
          );
          Loading.remove();
        }),
        catchError((err) => {
          Loading.remove();
          this.showErrMsg(err);
          throw err;
        })
      );
  }

  exportBaPerformance(payload: any) {
    Loading.pulse();
    const payloadSanitized: components["schemas"]["BaPerformanceExcelReportInputDto"] =
      {
        zone: payload.zone?.id,
        monthYr: moment(payload.month).format("MM/YYYY").toString(),
      };
    return this.apiService
      .downloadFileRequest("/api/report/performance", "post", payloadSanitized)
      .pipe(
        map((res) => {
          this.downloadExcel(
            res,
            `performance_report_${payloadSanitized.monthYr}.xlsx`
          );
          Loading.remove();
        }),
        catchError((err) => {
          Loading.remove();
          this.showErrMsg(err);
          throw err;
        })
      );
  }

  exportAttendance(prepayload: any) {
    // Loading.pulse();
    // const payloadSanitized: components["schemas"]["AttendanceSummaryExportInputDto"] =
    //   {
    //     year: parseInt(moment(prepayload.yearMonth).format("yyyy")),
    //     month: parseInt(moment(prepayload.yearMonth).format("MM")),
    //     zone: prepayload.companyZone?.id,
    //   };
    // return prepayload.rprtType === "Details"
    //   ? this.apiService
    //       .downloadFileRequest(
    //         "/api/report/attendance",
    //         "post",
    //         payloadSanitized
    //       )
    //       .pipe(
    //         map((res) => {
    //           this.downloadExcel(
    //             res,
    //             `performace_details_${payloadSanitized.month}-${payloadSanitized.year}.xlsx`
    //           );
    //           Loading.remove();
    //         }),
    //         catchError((err) => {
    //           Loading.remove();
    //           this.showErrMsg(err);
    //           throw err;
    //         })
    //       )
    //   : this.apiService
    //       .downloadFileRequest(
    //         "/api/report/attendance/summary",
    //         "post",
    //         payloadSanitized
    //       )
    //       .pipe(
    //         map((res) => {
    //           Loading.remove();
    //           this.downloadExcel(
    //             res,
    //             `attendance_summary_${payloadSanitized.month}-${payloadSanitized.year}.xlsx`
    //           );
    //         }),
    //         catchError((err) => {
    //           Loading.remove();
    //           this.showErrMsg(err);
    //           throw err;
    //         })
    //       );
  }

  exportCounterStockReport(prepayload: any) {
    const payloadSanitized:
      | components["schemas"]["CounterStockReportInputDto"] = {
      monthYr: moment(prepayload.monthYr).format("YYYY-MM"),
      companyZone: prepayload.companyZone?.id,
    };
    Loading.pulse();
    return this.apiService
      .downloadFileRequest("/api/report/stock", "post", payloadSanitized)
      .pipe(
        map((res) => {
          this.downloadExcel(
            res,
            `counter_stock_report_${payloadSanitized.monthYr}.xlsx`
          );
          Loading.remove();
        }),
        catchError((err) => {
          Loading.remove();
          this.showErrMsg(err);
          throw err;
        })
      );
  }

  exportBaRankReport(prepayload: any) {
    const payloadSanitized: components["schemas"]["BaRankReportInputDto"] = {
      yearMonth: moment(prepayload.monthYr).format("YYYY-MM"),
      zoneId: prepayload.companyZone?.id,
    };

    Loading.pulse();
    return this.apiService
      .downloadFileRequest("/api/report/userRank/ws", "post", {
        content: { "application/json": payloadSanitized },
      })
      .pipe(
        map((res) => {
          this.messageService.clear();
          this.messageService.add({
            key: "root-msgs",
            severity: "info",
            // detail: res?.message,
            sticky: true,
            closable: false,
          });
          Loading.remove();
        }),
        catchError((err) => {
          Loading.remove();
          this.showErrMsg(err);
          throw err;
        })
      );
  }

  exportPrimaryCategoryAnalysisReport(prepayload: any) {
    const payloadSanitized: components["schemas"]["CategoryReportInputDto"] = {
      monthYr: moment(prepayload.monthYr).format("YYYY-MM"),
      companyZone: prepayload.companyZone?.id,
    };
    Loading.pulse();
    return this.apiService
      .downloadFileRequest(
        "/api/report/category/primary",
        "post",
        payloadSanitized
      )
      .pipe(
        map((res) => {
          this.downloadExcel(
            res,
            `primary_category_analysis_${payloadSanitized.monthYr}.xlsx`
          );
          Loading.remove();
        }),
        catchError((err) => {
          Loading.remove();
          this.showErrMsg(err);
          throw err;
        })
      );
  }

  exportSecondaryCategoryAnalysisReport(prepayload: any) {
    const payloadSanitized: components["schemas"]["CategoryReportInputDto"] = {
      monthYr: moment(prepayload.monthYr).format("YYYY-MM"),
      companyZone: prepayload.companyZone?.id,
    };
    Loading.pulse();
    return this.apiService
      .downloadFileRequest(
        "/api/report/category/secondary",
        "post",
        payloadSanitized
      )
      .pipe(
        map((res) => {
          this.downloadExcel(
            res,
            `secondary_category_analysis_${payloadSanitized.monthYr}.xlsx`
          );
          Loading.remove();
        }),
        catchError((err) => {
          Loading.remove();
          this.showErrMsg(err);
          throw err;
        })
      );
  }

  exportUsers(prepayload: any) {
    const payloadSanitized = {
      zoneId: prepayload.companyZone?.id,
    } as const;
    const fieldName = prepayload.companyZone.fieldName;
    Loading.pulse();
    return this.apiService
      .downloadFileRequest("/api/report/users", "post", payloadSanitized)
      .pipe(
        map((res) => {
          this.downloadExcel(res, `BA_Details_${fieldName}.xlsx`);
          Loading.remove();
        }),
        catchError((err) => {
          Loading.remove();
          this.showErrMsg(err);
          throw err;
        })
      );
  }

  exportOutlets(prepayload: any) {
    const payloadSanitized = {
      zoneId: prepayload.companyZone?.id,
    } as const;
    const fieldName = prepayload.companyZone.fieldName;
    Loading.pulse();
    return this.apiService
      .downloadFileRequest("/api/report/outlet", "post", payloadSanitized)
      .pipe(
        map((res) => {
          this.downloadExcel(res, `outlet_details_${fieldName}.xlsx`);
          Loading.remove();
        }),
        catchError((err) => {
          Loading.remove();
          this.showErrMsg(err);
          throw err;
        })
      );
  }

  exportDistributor(prepayload: any) {
    const payloadSanitized = {
      zoneId: prepayload.companyZone?.id,
    } as const;
    const fieldName = prepayload.companyZone.fieldName;
    Loading.pulse();
    return this.apiService
      .downloadFileRequest("/api/report/distributor", "post", payloadSanitized)
      .pipe(
        map((res) => {
          this.downloadExcel(res, `distributor_details_${fieldName}.xlsx`);
          Loading.remove();
        }),
        catchError((err) => {
          Loading.remove();
          this.showErrMsg(err);
          throw err;
        })
      );
  }

  private showErrMsg(err: any) {
    this.messageService.clear();
    this.messageService.add({
      severity: "error",
      detail: err.error?.message,
      key: "root-msg-box",
    });
  }

  public downloadExcel(res: Blob, fileName: string) {
    const blob = new Blob([res], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
  }

  public downloadFromLink(url: string) {
    if (!url) return;
    const link = document.createElement("a");
    link.href = url;
    const fileName = url.split("/")[-1];
    link.download = fileName;
    link.click();
  }
}
