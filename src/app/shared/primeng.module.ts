import { NgModule } from "@angular/core";
import { AccordionModule } from "primeng/accordion";
import { AutoCompleteModule } from "primeng/autocomplete";
import { ButtonModule } from "primeng/button";
import { CalendarModule } from "primeng/calendar";
import { ChipModule } from "primeng/chip";
import { ConfirmDialogModule } from "primeng/confirmdialog";
import { DataViewModule } from "primeng/dataview";
import { DialogModule } from "primeng/dialog";
import { DropdownModule } from "primeng/dropdown";
import { FieldsetModule } from "primeng/fieldset";
import { FileUploadModule } from "primeng/fileupload";
import { ImageModule } from "primeng/image";
import { InputNumberModule } from "primeng/inputnumber";
import { InputSwitchModule } from "primeng/inputswitch";
import { InputTextModule } from "primeng/inputtext";
import { InputTextareaModule } from "primeng/inputtextarea";
import { MessageModule } from "primeng/message";
import { MultiSelectModule } from "primeng/multiselect";
import { OverlayPanelModule } from "primeng/overlaypanel";
import { PaginatorModule } from "primeng/paginator";
import { PasswordModule } from "primeng/password";
import { TableModule } from "primeng/table";
import { TabViewModule } from "primeng/tabview";
import { TagModule } from "primeng/tag";
import { TimelineModule } from "primeng/timeline";
import { TreeModule } from "primeng/tree";

@NgModule({
  exports: [
    TreeModule,
    ButtonModule,
    PasswordModule,
    InputTextModule,
    InputTextareaModule,
    InputNumberModule,
    DropdownModule,
    DialogModule,
    ConfirmDialogModule,
    TableModule,
    TagModule,
    InputSwitchModule,
    CalendarModule,
    PaginatorModule,
    TabViewModule,
    FileUploadModule,
    FieldsetModule,
    DataViewModule,
    ImageModule,
    OverlayPanelModule,
    ChipModule,
    TimelineModule,
    MessageModule,
    AutoCompleteModule,
    MultiSelectModule,
    AccordionModule,
  ],
})
export class PrimeNgModule {}
