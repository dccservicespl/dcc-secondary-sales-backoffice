import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { Fzf } from "fzf";
import { BehaviorSubject, Observable, Subject, of, takeUntil } from "rxjs";
import { components } from "../../api/models";
import { fromRootActions } from "../../store/root.action";
import { selectOutlets } from "../../store/root.selectors";

@Component({
  selector: "app-outlet-multiselect",
  template: `
    <p-multiSelect
      [options]="(suggestions$$ | async) || []"
      [formControl]="control"
      [filter]="true"
      filterBy="outletName,outletCode"
      optionLabel="outletName"
      class="w-full"
      [selectionLimit]="selectionLimit"
      placeholder="Search Outlet with code"
      (onChange)="emitValue($event)"
    >
      <ng-template let-outlet pTemplate="item">
        <div class="flex align-items-center gap-2">
          <div>{{ outlet.outletName + " [" + outlet.outletCode + "] " }}</div>
        </div>
      </ng-template>
    </p-multiSelect>

    <div class="mt-3 chips-section flex flex-wrap">
      <p-chip *ngFor="let value of control.value" class="mr-2 mt-2">
        <div class="p-2">{{ value?.outletName }}</div>
        <div class="chip-cross-btn">
          <button
            pButton
            icon="pi pi-times-circle"
            styleClass="p-button-rounded"
            (click)="clearControlValue(value)"
          ></button>
        </div>
      </p-chip>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})

// (onFilter)="search($event)"
export class OutletMultiselectComponent implements OnInit {
  @Input("control") control!: FormControl;
  @Input("options") options$!: Observable<components["schemas"]["OutletVo"][]>;
  @Input("selectionLimit") selectionLimit!: number;
  @Output("onChange") onChange!: EventEmitter<
    components["schemas"]["OutletVo"] | undefined
  >;

  suggestions$$!: BehaviorSubject<components["schemas"]["OutletVo"][]>;
  options!: components["schemas"]["OutletVo"][];
  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {
    this.selectionLimit = 50000;
    this.suggestions$$ = new BehaviorSubject<
      components["schemas"]["OutletVo"][]
    >([]);
    this.options = [];
    this.componentDestroyed$ = new Subject();
    this.control = new FormControl("");
    this.onChange = new EventEmitter();
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromRootActions.searchOutlet({
        payload: {},
      })
    );
    this.options$ = this.store.select(selectOutlets) || of([]);
    this.options$
      .pipe(takeUntil(this.componentDestroyed$))
      .subscribe((data) => {
        this.suggestions$$.next(data);
        this.options = data;
      });
  }

  search($event: any) {
    const list = new Fzf(this.options, {
      selector: (item) => `${item.outletName} (${item.outletCode})`, // bcde (2)
    });
    this.suggestions$$.next(list.find($event.filter).map((_) => _.item));
    return;
  }

  clearControlValue(value: components["schemas"]["OutletVo"]) {
    this.control.setValue(
      this.control.value.filter((v: any) => v.id !== value.id)
    );
  }

  emitValue = (val: any) => this.onChange.emit(val);

  ngOnChanges(changes: SimpleChanges): void {}

  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();
  }
}
