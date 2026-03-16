import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { Observable, Subject, debounceTime, of, takeUntil } from "rxjs";
import { components } from "../../api/models";
import { fromRootActions } from "../../store/root.action";
import {
  selectProductCategory,
  selectProductCategoryList,
} from "../../store/root.selectors";

@Component({
  selector: "app-category-dropdown",
  template: `
    <p-dropdown
      class="mt-2 w-full"
      placeholder="Search Category"
      [options]="(options$ | async) || []"
      optionLabel="categoryName"
      [formControl]="control"
      [filter]="true"
      filterBy="categoryName"
      (onChange)="onCategoryChange()"
    >
      <ng-template let-item pTemplate="item">
        <div class="flex align-items-center gap-2">
          {{ item.categoryName }}
        </div>
      </ng-template>
    </p-dropdown>
  `,
})
export class CategoryDropdownComponent implements OnInit, OnDestroy {
  @Input("control") control!: FormControl;
  @Input("options") options$!: Observable<
    components["schemas"]["ProductCategoryVo"][]
  >;
  @Output() categorySelected = new EventEmitter<
    components["schemas"]["ProductCategoryVo"]
  >();
  suggestions!: components["schemas"]["ProductCategoryVo"][];
  componentDestroyed$!: Subject<boolean>;

  @Input("parent")
  parent!: number;

  constructor(private store: Store) {
    this.suggestions = [];
    this.control = new FormControl("");
    this.componentDestroyed$ = new Subject();
    this.parent = -1;
  }

  ngOnInit(): void {
    if (this.parent == 0) {
      this.store.dispatch(
        fromRootActions.searchProductCategory({
          parent: this.parent,
        })
      );
      this.options$ = this.store.select(selectProductCategory) || of([]);
      this.options$
        .pipe(takeUntil(this.componentDestroyed$))
        .subscribe((parent) => (this.suggestions = parent));
    } else if (this.parent > 0) {
      this.store.dispatch(
        fromRootActions.categoryListItem({
          parent: this.parent,
        })
      );
      this.options$ = this.store.select(selectProductCategoryList) || of([]);
      this.options$
        .pipe(takeUntil(this.componentDestroyed$))
        .subscribe((parent) => (this.suggestions = parent));
    }
  }

  onCategoryChange() {
    const selectedCategory = this.control.value;
    console.log("Selected Category ID:", selectedCategory.id);
    this.categorySelected.emit(selectedCategory);
  }

  search($event: any) {
    of($event)
      .pipe(takeUntil(this.componentDestroyed$), debounceTime(500))
      .subscribe(() => {
        this.store.dispatch(
          fromRootActions.searchProductCategory({
            parent: this.parent,
          })
        );
      });
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.parent);

    if (changes["parent"])
      if (this.parent == 0) {
        this.store.dispatch(
          fromRootActions.searchProductCategory({
            parent: this.parent,
          })
        );
        this.options$ = this.store.select(selectProductCategory) || of([]);
        this.options$
          .pipe(takeUntil(this.componentDestroyed$))
          .subscribe((parent) => (this.suggestions = parent));
      } else if (this.parent > 0) {
        this.store.dispatch(
          fromRootActions.categoryListItem({
            parent: this.parent,
          })
        );
        this.options$ = this.store.select(selectProductCategoryList) || of([]);
        this.options$
          .pipe(takeUntil(this.componentDestroyed$))
          .subscribe((parent) => (this.suggestions = parent));
      }
  }

  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();
  }
}
