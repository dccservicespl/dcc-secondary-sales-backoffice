import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnDestroy,
  OnInit,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { Observable, Subject } from "rxjs";
import { components } from "../../api/models";
import { fromRootActions } from "../../store/root.action";
import { selectDropdownMasterByFieldType } from "../../store/root.selectors";
import { IRootState } from "../../store/root.state";

@Component({
  selector: "app-generic-master-dropdown",
  template: `
    <p-dropdown
      class="form-dropdown"
      [options]="(options$ | async) || []"
      [placeholder]="placeholder"
      [formControl]="control"
      [disabled]="disabled"
      optionLabel="fieldName"
    >
    </p-dropdown>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenericMasterDropdownComponent implements OnInit, OnDestroy {
  @Input("placeholder") placeholder!: string;
  @Input("fieldType") fieldType!: keyof IRootState["dropdownMasters"];
  @Input("control") control!: FormControl;
  @Input("disabled") disabled!: boolean;
  options$!: Observable<components["schemas"]["DropdownMasterVo"][]>;
  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {
    this.componentDestroyed$ = new Subject();
    this.control = new FormControl(null);
    this.placeholder = "";
    this.disabled = false;
  }

  ngOnInit() {
    this.options$ = this.store.select(
      selectDropdownMasterByFieldType(this.fieldType)
    );
    this.store.dispatch(
      fromRootActions.loadDropdownMaster({ fieldType: this.fieldType })
    );
  }

  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();
  }
}
