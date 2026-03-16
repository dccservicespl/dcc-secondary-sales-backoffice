import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Store } from "@ngrx/store";
import { components, fromRootActions } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Observable, Subject, takeUntil } from "rxjs";
import { IFilters } from "src/app/ba/store/ba.state";
import { fromProductActions } from "../../store/product.actions";
import {
  selectAppliedFilters,
  selectFilterCount,
  selectPage,
  selectPaginatedData,
  selectRecordCount,
  selectSize,
} from "../../store/product.selectors";
import { NoopAnimationPlayer } from "@angular/animations";
import { log } from "console";

@Component({
  selector: "app-product-list",
  templateUrl: "./product-list.component.html",
  styleUrls: ["./product-list.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class ProductListComponent {
  products$!: Observable<any>;
  page$!: Observable<number>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;

  addProductDialogVisibility!: boolean;
  addSubcategoryDialogVisibility!: boolean;
  filters!: FormGroup;
  subCategory!: FormGroup
  downloadFilter!: FormGroup;
  filterCount$!: Observable<number>;
  appliedFilters$!: Observable<IFilters>;
  selectedFilters!: any[];
  componentDestroyed$$!: Subject<boolean>;

  constructor(private fb: FormBuilder, private store: Store) {
    this.addProductDialogVisibility = false;
    this.addSubcategoryDialogVisibility =false;
    this.selectedFilters = [];
    this.products$ = this.store.select(selectPaginatedData);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.componentDestroyed$$ = new Subject();
    this.appliedFilters$ = this.store.select(selectAppliedFilters);
    this.buildFilterForm();
    this.buildSubCategoryForm();
    this.buildDownloadForm();
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromProductActions.fetch({ payload: { page: 1, size: 10 } })
    );
    this.patchFilters();
    this.store.dispatch(fromRootActions.refresh());
  }
  buildFilterForm() {
    this.filters = this.fb.group({
      divisionId: [null],
      productName: [null],
      productCode: [null],
    });
  }
  buildSubCategoryForm(){
    this.subCategory = this.fb.group({
      primaryCategory: [null, Validators.required],
      categoryName: ['', Validators.required]
    });
  }
 


  buildDownloadForm() {
    this.downloadFilter = this.fb.group({
      division: [null, Validators.required],
    });
  }
  patchFilters() {
    this.appliedFilters$
      .pipe(takeUntil(this.componentDestroyed$$))
      .subscribe((data) => {
        this.filters.patchValue({ ...data });
      });
  }

  applyFilters(opControl: any) {
    opControl.hide();
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
    this.store.dispatch(
      fromProductActions.fetch({ payload: { ...this.filters.value } })
    );
  }

  clearFilter(filter: any) {
    this.filters.reset({ ...this.filters.value, [filter.key]: null });
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
  }
  clearFilters() {
    this.filters.reset();
    this.selectedFilters = [];
    this.store.dispatch(fromProductActions.clearFilters());
  }
  getSelectedFilters(formValues: any) {
    return Object.keys(formValues)
      .filter((item) => formValues[item] !== null)
      .map((item) => ({ key: item, value: formValues[item] }));
  }

  paginate($event: any) {
    this.store.dispatch(
      fromProductActions.fetch({
        payload: { page: $event.page + 1, size: $event.rows },
      })
    );
  }

  search(event: any) {}

  export() {
    this.store.dispatch(
      fromProductActions.exportProduct({
        division: this.downloadFilter.value.division,
      })
    );
  }

  downloadTarget() {}

  uploadTarget($event: any) {
    this.store.dispatch(fromProductActions.upload({ file: $event.files[0] }));
  }

  toggleState($event: any, product: components["schemas"]["ProductVo"]) {
    this.store.dispatch(
      fromProductActions.toggleState({
        payload: { id: product.id, status: $event.checked },
      })
    );
  }

  openAddProductDialog() {
    this.addProductDialogVisibility = true;
  }
  closeAddProductDialog = () => {
    this.addProductDialogVisibility = false;
  };
  openAddSubcategoryDialog(){
     this.addSubcategoryDialogVisibility = true;
  }
   closeAddSubcategoryDialog = () => {
    this.subCategory.reset()
    this.addSubcategoryDialogVisibility = false;
  };
  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
  saveSubCategory = () => {
    console.log("Payload -->" , this.subCategory.value);
    
    this.store.dispatch(
      fromProductActions.saveSubCategory({
        payload: this.subCategory.value,
        successCallback: this.closeAddSubcategoryDialog,
      })
    );
  };
 
}
