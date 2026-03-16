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
import { selectBeats } from "../../store/root.selectors";

@Component({
  selector: "app-beat-multiselect",
  template: `
    <p-multiSelect
      [options]="(options$ | async) || []"
      [formControl]="control"
      [filter]="true"
      filterBy="beatName"
      optionLabel="beatName"
      class="w-full"
      placeholder="Search users"
    >
    </p-multiSelect>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
// (onFilter)="search($event)"
export class BeatMultiSelect implements OnInit {
  @Input("control") control!: FormControl;

  options$!: Observable<components["schemas"]["BeatName"][]>;
  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {
    this.options$ = this.store.select(selectBeats);
    this.componentDestroyed$ = new Subject();
    this.control = new FormControl("");
  }

  ngOnInit(): void {
    this.store.dispatch(fromRootActions.loadBeatName());
  }
}
