import { Component, OnInit } from "@angular/core";
import { MessageService } from "primeng/api";
import { WebsocketService } from "src/app/shared/service/websocket.service";
import { Message } from "stompjs";
import { ReportService } from "../../report.service";

@Component({
  selector: "app-page",
  templateUrl: "./page.component.html",
  styleUrls: ["./page.component.scss"],
})
export class PageComponent implements OnInit {
  constructor(
    private webSocketService: WebsocketService,
    private messageService: MessageService,
    private reportService: ReportService
  ) {}

  ngOnInit(): void {
    this.webSocketService.subscribe("/topic/report-ready", this.downloadReport);
  }

  downloadReport = (frame: Message) => {
    console.log(frame);
    const bodyObj = JSON.parse(frame.body);
    var base64String = JSON.parse(frame.body)?.data;
    var binaryData = atob(base64String);
    var uint8Array = new Uint8Array(binaryData.length);
    for (var i = 0; i < binaryData.length; i++) {
      uint8Array[i] = binaryData.charCodeAt(i);
    }
    var blob = new Blob([uint8Array], { type: "application/octet-stream" });
    this.reportService.downloadExcel(blob, bodyObj?.fileName);
    this.messageService.clear();
    this.messageService.add({
      key: "root-msgs",
      detail: "Report has been downloaded",
      life: 10000,
      severity: "success",
    });
  };

  showReportWSErr = (frame: Message) => {
    const jsonObj = JSON.parse(frame.body);
    this.messageService.clear();
    this.messageService.add({
      key: "root-msgs",
      detail: jsonObj?.message,
      life: 10000,
      severity: "danger",
    });
  };
}
