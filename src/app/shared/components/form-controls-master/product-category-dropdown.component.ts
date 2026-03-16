import {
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
import { Observable, Subject, map, of } from "rxjs";
import { components } from "../../api/models";
import { fromRootActions } from "../../store/root.action";
import {
  selectProductCategory,
  selectProductCategoryList,
} from "../../store/root.selectors";

@Component({
  selector: "app-product-category-dropdown",
  template: `
    <p-dropdown
      class="mt-2 w-full"
      placeholder="Search Category"
      [options]="(options$ | async) || []"
      optionLabel="categoryName"
      [formControl]="control"
      dataKey="id"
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
export class ProductCategoryDropdownComponent implements OnChanges, OnInit {
  @Input("control") control!: FormControl;
  @Output() categorySelected = new EventEmitter<
    components["schemas"]["ProductCategoryVo"]
  >();
  @Input("parent")
  parent!: number;
  @Input() hideAllOption: boolean = false;

  options$!: Observable<components["schemas"]["ProductCategoryVo"][]>;
  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {
    this.control = new FormControl("");
    this.componentDestroyed$ = new Subject();
    this.parent = -1;
  }

  ngOnInit(): void {
    if (this.parent !== -1) {
      this.store.dispatch(
        fromRootActions.searchProductCategory({
          parent: this.parent,
        })
      );
      //this.options$ = this.store.select(selectProductCategory) || of([]);
        this.options$ = this.store.select(selectProductCategory).pipe(
        map(categories => {
          if (this.hideAllOption) {
            // Filter out any item where name is "All" (case-insensitive)
            return categories.filter(c => c.categoryName?.toLowerCase() !== 'all');
          }
          return categories;
        })
      );
    }
  }

  onCategoryChange() {
    const selectedCategory = this.control.value;
    this.categorySelected.emit(selectedCategory);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["parent"])
      if (this.parent !== -1) {
        this.store.dispatch(
          fromRootActions.categoryListItem({
            parent: this.parent,
          })
        );
        //this.options$ = this.store.select(selectProductCategoryList) || of([]);
            this.options$ = this.store.select(selectProductCategoryList).pipe(
          map(categories => this.hideAllOption 
            ? categories.filter(c => c.categoryName?.toLowerCase() !== 'all') 
            : categories
          )
        );
      }
  }

  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();
  }
}
