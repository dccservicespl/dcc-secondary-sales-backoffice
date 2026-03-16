import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { Observable } from "rxjs";
import { components } from "src/app/shared/api/models";
import { fromRootActions } from "src/app/shared/store/root.action";
import { selectUserTypes } from "src/app/shared/store/root.selectors";

@Component({
  selector: "app-user-type-dropdown",
  template: `
    <p-dropdown
      class="mt-2 form-dropdown"
      [options]="(options$ | async) || []"
      [placeholder]="placeholder"
      [formControl]="control"
      optionLabel="userType"
      (onChange)="onSelect($event)"
    >
    </p-dropdown>
  `,
})
export class UserTypeDropdownComponent implements OnInit {
  @Input("placeholder") placeholder!: string;
  @Input("formType") formType!: "BA" | "ST";
  @Input("control") control!: FormControl;
  @Output("value") value!: EventEmitter<components["schemas"]["UserTypeVo"]>;

  options$!: Observable<components["schemas"]["UserTypeVo"][]>;

  constructor(private store: Store) {
    this.placeholder = "Choose User Type";
    this.control = new FormControl(null);
    this.options$ = this.store.select(selectUserTypes(this.formType));
    this.value = new EventEmitter();
  }

  ngOnInit() {
    this.store.dispatch(
      fromRootActions.loadUsertypes({ formType: this.formType })
    );
  }

  onSelect($event: any) {
    this.value.emit($event.value);
  }
}
