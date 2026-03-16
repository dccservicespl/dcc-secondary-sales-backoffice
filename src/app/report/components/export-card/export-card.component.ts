import { Component, ContentChild, Input, TemplateRef } from "@angular/core";

@Component({
  selector: "app-export-card",
  templateUrl: "./export-card.component.html",
  styleUrls: ["./export-card.component.scss"],
})
export class ExportCardComponent {
  @ContentChild("download") download!: TemplateRef<any>;
  @Input("heading") heading: string = "";
  @Input("desc") desc: string = "";
}
