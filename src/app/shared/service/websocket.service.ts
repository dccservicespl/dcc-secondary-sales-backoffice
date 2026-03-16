import { Injectable } from "@angular/core";
import { MessageService } from "primeng/api";
import * as SockJS from "sockjs-client";
import { environment } from "src/environments/environment";
import * as Stomp from "stompjs";

@Injectable({ providedIn: "root" })
export class WebsocketService {
  private baseUrl!: string;
  private stompClient!: Stomp.Client;
  private contextPath!: string;

  constructor(private messageService: MessageService) {
    this.contextPath = "/ws";
    this.baseUrl = environment.baseUrl;
    // this.baseUrl = "http://localhost:9092";
    const socket = new SockJS(this.baseUrl + this.contextPath);
    this.stompClient = Stomp.over(socket);
  }

  subscribe(
    topic: string,
    callback: any = (frame: Stomp.Message) => null,
    fallback: any = () => null
  ) {
    let retryCount = 0;
    this.stompClient.connect(
      {},

      () => {
        this.stompClient.subscribe(topic, (message) => {
          callback(message);
        });
      },
      (err) => {
        // this.messageService.clear();
        // this.messageService.add({
        //   severity: "error",
        //   detail:
        //     "Socket Connection Lost. Try to download reports after a while or refresh the page.",
        //   key: "root-msg-box",
        //   life: 3000,
        // });
        fallback();
        setTimeout(() => {
          if (retryCount < 10) {
            this.subscribe(topic, callback, fallback);
            retryCount++;
          }
        }, 2000);
      }
    );
  }
}
