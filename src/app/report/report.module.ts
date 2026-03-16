import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { PrimeNgModule, SharedModule } from "@ojb/shared";
import { AttendanceReportComponent } from "./components/attendance-report.component";
import { BaPerformanceReportComponent } from "./components/ba-performance-report/ba-performance-report.component";
import { BaRankReportComponent } from "./components/ba-rank-report.component";
import { BaUserReportComponent } from "./components/ba-user-report.component";
import { CounterStockReportComponent } from "./components/counter-stock-report.component";
import { DailyPurchaseExportComponent } from "./components/daily-purchase-export/daily-purchase-export.component";
import { DistributorReportComponent } from "./components/distributor-report.component";
import { DownloadPageComponent } from "./components/download-page/download-page.component";
import { ExportCardComponent } from "./components/export-card/export-card.component";
import { OutletReportComponent } from "./components/outlet-report.component ";
import { PrimaryCategoryAnalysisReportComponent } from "./components/primary-category-analysis-report.component";
import { SecondaryCategoryAnalysisReportComponent } from "./components/secondary-category-analysis-report.component";
import { PageComponent } from "./page/page/page.component";

@NgModule({
  declarations: [
    PageComponent,
    ExportCardComponent,
    DailyPurchaseExportComponent,
    BaPerformanceReportComponent,
    AttendanceReportComponent,
    CounterStockReportComponent,
    PrimaryCategoryAnalysisReportComponent,
    SecondaryCategoryAnalysisReportComponent,
    BaUserReportComponent,
    OutletReportComponent,
    BaRankReportComponent,
    DistributorReportComponent,
    DownloadPageComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
      },
      { path: ":reportType", component: DownloadPageComponent },
    ]),
    PrimeNgModule,
  ],
})
export class ReportModule {}
