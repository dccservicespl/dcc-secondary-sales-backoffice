import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { Observable, Subject, debounceTime, of, takeUntil } from "rxjs";
import { components } from "../../api/models";
import { fromRootActions } from "../../store/root.action";
import { selectOutlets } from "../../store/root.selectors";

//TODO: search with code also

@Component({
  selector: "app-outlet-autocomplete",
  template: `
    <p-autoComplete
      class="mt-2 w-full"
      placeholder="Search Outlet"
      [suggestions]="suggestions"
      [formControl]="control"
      (completeMethod)="search($event)"
      field="outletName"
    >
      <ng-template let-item pTemplate="item">
        <div class="flex align-items-center gap-2">
          {{ item.outletName + " [" + item.outletCode + "]" }}
        </div>
      </ng-template>
    </p-autoComplete>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OutletAutocomplete implements OnInit, OnDestroy {
  @Input("control") control!: FormControl;
  @Input("options") options$!: Observable<components["schemas"]["OutletVo"][]>;
  suggestions!: components["schemas"]["OutletVo"][];
  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {
    this.suggestions = [];
    this.componentDestroyed$ = new Subject();
    this.control = new FormControl("");
  }

  ngOnInit(): void {
    this.options$ = this.store.select(selectOutlets) || of([]);
    this.options$
      .pipe(takeUntil(this.componentDestroyed$))
      .subscribe((data) => (this.suggestions = data));
  }

  search($event: any) {
    of($event)
      .pipe(takeUntil(this.componentDestroyed$), debounceTime(500))
      .subscribe((controlValue) => {
        this.store.dispatch(
          fromRootActions.searchOutlet({
            payload: { searchInput: controlValue.query, active: true },
          })
        );
      });
  }

  ngOnChanges(changes: SimpleChanges): void {}

  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();
  }
}
