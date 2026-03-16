import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { Observable, Subject, subscribeOn, takeUntil } from "rxjs";
import { selectSubcategories } from "../../store/product.selector";
import { TreeService } from "../../service/tree.service";

@Component({
  selector: "app-subcategory-list",
  templateUrl: "./subcategory-list.component.html",
  styleUrls: ["./subcategory-list.component.scss"],
})
export class SubcategoryListComponent implements OnInit, OnDestroy {
  _subcategories$!: Observable<any[]>;
  _selectedCategories: any[] = [];
  _componentDestroyed$$!: Subject<boolean>;

  constructor(
    private activatedRoute: ActivatedRoute,
    private store: Store,
    private treeService: TreeService
  ) {
    this._componentDestroyed$$ = new Subject();
  }

  ngOnInit(): void {
    this.patchSubcategories();
  }
  patchSubcategories() {
    this.activatedRoute.paramMap
      .pipe(takeUntil(this._componentDestroyed$$))
      .subscribe((data) => {
        this._subcategories$ = this.store.select(
          selectSubcategories(data.get("catId") || "")
        );
      });
  }
  onCardClick(category: any) {
    this.treeService.expand(category, true, 0);
  }
  async selectCategory(item: any) {
    if (!this.isSelected(item)) this._selectedCategories.push(item);
    else this.removeFromSelectedCategories(item);
  }

  isSelected(item: any) {
    return this._selectedCategories.filter((i) => i === item).length === 1;
  }

  removeFromSelectedCategories(item: any) {
    this._selectedCategories = this._selectedCategories.filter(
      (i) => i !== item
    );
  }

  clearSelection() {
    this._selectedCategories = [];
  }

  ngOnDestroy(): void {
    this._componentDestroyed$$.next(true);
    this._componentDestroyed$$.complete();
  }
}
