import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { fromRootActions } from "@ojb/shared";
import { Observable, map } from "rxjs";
import { components } from "../../api/models";
import {
  selectPriorUserTypes,
  selectPriorityUserTypesData,
} from "../../store/root.selectors";
import { IPriorityUserType } from "../../store/root.state";

@Component({
  selector: "app-priority-usertype-dropdown",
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
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriorityUserTypeDropdownComponent implements OnInit, OnChanges {
  @Input("placeholder") placeholder!: string;
  @Input("priority") priority!: number | undefined;
  @Input("control") control!: FormControl;
  @Output("value") value!: EventEmitter<components["schemas"]["UserTypeVo"]>;
  options$!: Observable<components["schemas"]["UserTypeVo"][]>;
  priorUserTypes$!: Observable<IPriorityUserType[]>;

  constructor(private store: Store) {
    this.placeholder = "";
    this.priority = 0;
    this.control = new FormControl(null);
    this.value = new EventEmitter();
    if (this.priority)
      this.options$ = this.store.select(
        selectPriorityUserTypesData(this.priority)
      );

    this.priorUserTypes$ = this.store.select(selectPriorUserTypes);
  }

  ngOnInit() {
    if (this.priority)
      this.store.dispatch(
        fromRootActions.fetchPriorUserTypes({ priority: this.priority })
      );
    this.options$ = this.priorUserTypes$.pipe(
      map((data) => data.filter((_) => _.priority === this.priority)),
      map((data) => (data.length === 0 ? [] : data[0].data))
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["priority"]) {
      console.log("Currently chosen priority: ", this.priority);

      if (this.priority)
        this.store.dispatch(
          fromRootActions.fetchPriorUserTypes({ priority: this.priority })
        );
      // if (this.priority)
      // this.options$ = this.store.select(
      //   selectPriorityUserTypesData(this.priority)
      // );

      // );
    }
  }

  onSelect($event: any) {
    this.value.emit($event.value);
  }
}
