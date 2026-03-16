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
import { selectBeats } from "../../store/root.selectors";

@Component({
  selector: "app-beat-name-dropdown",
  template: `
    <p-dropdown
      class="form-dropdown"
      [options]="(options$ | async) || []"
      [placeholder]="placeholder"
      [formControl]="control"
      [filter]="true"
      filterBy="beatName"
      optionLabel="beatName"
    >
    </p-dropdown>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BeatNameDropdown implements OnInit, OnDestroy {
  @Input("placeholder") placeholder!: string;
  @Input("control") control!: FormControl;
  options$!: Observable<components["schemas"]["BeatName"][]>;
  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {
    this.componentDestroyed$ = new Subject();
    this.control = new FormControl(null);
    this.placeholder = "";
  }

  ngOnInit() {
    this.options$ = this.store.select(selectBeats);
    this.store.dispatch(fromRootActions.loadBeatName());
  }

  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();
  }
}
