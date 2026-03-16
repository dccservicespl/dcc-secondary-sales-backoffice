import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { Observable, Subject } from "rxjs";
import { components } from "../../api/models";
import { fromRootActions } from "../../store/root.action";
import { selectBeats, selectBeatTypes } from "../../store/root.selectors";

@Component({
  selector: "app-beat-type-dropdown",
  template: `
    <p-dropdown
      class="form-dropdown"
      [options]="(options$ | async) || []"
      [placeholder]="placeholder"
      [formControl]="control"
      optionLabel="beatType"
    >
    </p-dropdown>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BeatTypeDropdown implements OnInit {
  @Input("placeholder") placeholder!: string;
  @Input("control") control!: FormControl;
  options$!: Observable<components["schemas"]["BeatTypeMst"][]>;
  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {
    this.componentDestroyed$ = new Subject();
    this.control = new FormControl(null);
    this.placeholder = "";
  }

  ngOnInit() {
   this.options$ = this.store.select(selectBeatTypes);
   this.store.dispatch(fromRootActions.loadBeatTypeName());
  }

}
   