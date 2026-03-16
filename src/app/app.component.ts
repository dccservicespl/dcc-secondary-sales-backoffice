import { Component, OnInit } from "@angular/core";
import { PrimeNGConfig } from "primeng/api";
import * as Stomp from "stompjs";
import { ReportService } from "./report/report.service";
// Declare SockJS and Stomp
@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
})
export class AppComponent implements OnInit {
  stompClient!: Stomp.Client;

  constructor(
    private primengConfig: PrimeNGConfig,
    private reportService: ReportService
  ) {}

  ngOnInit() {
    this.primengConfig.ripple = true;
  }
}
