import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnDestroy,
  OnInit,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { fromRootActions } from "@ojb/shared";
import { Fzf } from "fzf";
import { Observable, Subject, takeUntil } from "rxjs";
import { selectStates } from "../../store/root.selectors";

@Component({
  selector: "app-region-autocomplete",
  template: `
    <p-dropdown
      class="mt-2 "
      placeholder="Choose Region"
      [options]="(options$ | async) || []"
      [formControl]="control"
    >
    </p-dropdown>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
// (completeMethod)="search($event)"
export class RegionAutocompleteComponent implements OnInit, OnDestroy {
  @Input("control") control!: FormControl;
  @Input("label") label!: string;
  options$!: Observable<string[]>;
  _options!: string[];
  _suggestions!: string[];
  componentDestroyed$$!: Subject<boolean>;

  constructor(private store: Store) {
    this.options$ = this.store.select(selectStates);
    this._options = [];
    this.control = new FormControl("");
    this.componentDestroyed$$ = new Subject();
  }

  ngOnInit(): void {
    this.options$ = this.store.select(selectStates);
    this.options$
      .pipe(takeUntil(this.componentDestroyed$$))
      .subscribe((data) => {
        this._suggestions = data;
        this._options = data;
      });

    this.store.dispatch(fromRootActions.loadStates({ countryId: "IN" }));
  }

  search($event: any) {
    const list = new Fzf(this._options);
    this._suggestions = list.find($event.query).map((_) => _.item);
  }

  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
}
