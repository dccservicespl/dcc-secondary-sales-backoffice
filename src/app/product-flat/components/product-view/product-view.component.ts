import { Component } from "@angular/core";
import { FormArray, FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { ApiService, components } from "@ojb/shared";
import {
  fadeInOnEnterAnimation,
  fadeOutOnLeaveAnimation,
  slideInRightOnEnterAnimation,
} from "angular-animations";
import { Observable, Subject, takeUntil } from "rxjs";
import { fromProductActions } from "../../store/product.actions";
import { selectCurrentProduct } from "../../store/product.selectors";

@Component({
  selector: "app-product-flat-view",
  templateUrl: "./product-view.component.html",
  styleUrls: [
    "./product-view.component.scss",
    "../../../../assets/layout/styles/app/_forms.scss",
    "../../page/common.scss",
  ],
  animations: [
    slideInRightOnEnterAnimation({ anchor: "enter" }),
    fadeInOnEnterAnimation({ anchor: "video-enter" }),
    fadeOutOnLeaveAnimation({ anchor: "video-leave" }),
  ],
})
export class ProductViewComponent {
  imagesToBeUploaded: any[] = [];
  videoLinks = new FormArray([new FormControl("")]);
  units = ["ml", "gm"];
  qty = 1;
  arr = [1, 2, 3];
  productForm!: FormGroup;
  _productId!: string | null;
  _chosenImageFiles!: File[];
  _chosenDocFiles!: File[];
  currentProduct$!: Observable<any>;
  _selectedParent: number;
  componentDestroyed$$!: Subject<boolean>;

  constructor(
    private store: Store,
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private apiService: ApiService
  ) {
    this.buildForm();
    this._productId = null;
    this.componentDestroyed$$ = new Subject();
    this.currentProduct$ = this.store.select(selectCurrentProduct);
    this._chosenImageFiles = [];
    this._chosenDocFiles = [];
       this._selectedParent = -1;
  }
  ngOnInit() {
    this.videoLinks.removeAt(0);
    this.productForm.valueChanges.subscribe((data) => console.log(data));
    this._productId = this.activatedRoute.snapshot.paramMap.get("id");
    this._productId
      ? this.store.dispatch(
          fromProductActions.fetchCurrentProduct({ id: this._productId })
        )
      : null;
    this.currentProduct$
      .pipe(takeUntil(this.componentDestroyed$$))
      .subscribe((data) => (data ? this.patchForm(data) : null));
  }

  buildForm() {
    this.productForm = this.fb.group({
      id: [null],
      // division: [null,],
      division: [{ value: null, disabled: true }],
      name: [null],
      category:[null],
      categoryName: [{ value: '', disabled: true }], 
      subCategory:[null],
      code:[null],
      ptr: [{ value: null, disabled: true }],
      ptd: [{ value: null, disabled: true }],
      productMRP: [{ value: null, disabled: true }],
      unit: [{ value: null, disabled: true }],
      size: [{ value: null, disabled: true }],
      packagingType: [{ value: null, disabled: true }],
      minBatchQty: [{ value: null, disabled: true }],
    });
  }

  patchForm(data: any) {
      console.log("Data-->", data);
      if (data.category && data.category.id){
        this._selectedParent = data.category.id;
      }
      setTimeout(() => {
      this.productForm.patchValue({
        ...data,
        category: data.category,
        categoryName: data.category?.categoryName,
        subCategory: data.subcategory
      });
    });

    // this.productForm.patchValue({
    //   ...data,
    //   subCategory: data.subcategory
    // });
    data.media
      .filter((_: any) => _.tabName === "videos")
      .map((_: any) => _.filePath)
      .forEach((value: any) => {
        this.videoLinks.push(new FormControl(value));
        console.log("File path: ", value);
      });
  }

  chooseImageFiles = ($event: any) => {
    this._chosenImageFiles = $event.currentFiles;
  };

  removeImageFiles($event: any) {
    this._chosenImageFiles = this._chosenImageFiles.filter(
      (_) => _ !== $event.file
    );
  }

  chooseDocFiles = ($event: any) => {
    this._chosenDocFiles = $event.currentFiles;
  };

  removeDocFiles($event: any) {
    this._chosenDocFiles = this._chosenDocFiles.filter(
      (_) => _ !== $event.file
    );
  }

  upload() {
    this.store.dispatch(
      fromProductActions.save({
        payload: {
          media: {
            images: this._chosenImageFiles,
            docs: this._chosenDocFiles,
            videos: this.videoLinks.value as any[],
          },
        },
      })
    );
  }
    upDateProduct() {
    const form = this.productForm.getRawValue();
    const payload = {
      id: form.id,
      productName: form.name,
      productCode: form.code,
      categoryId: form.subCategory?.id,
    };
    console.log("UPDATE PRODUCT PAYLOAD:", payload);
    this.store.dispatch(
      fromProductActions.updateProduct({
        payload
      })
    );
  }

  

  addLink() {
    this.videoLinks.push(new FormControl(""));
  }

  removeLink(idx: number) {
    this.videoLinks.removeAt(idx);
  }

  downloadMedia(url: string) {
    this.store.dispatch(fromProductActions.download({ link: url }));
  }
  ngOnDestroy() {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
  primaryCategorySelected(parent: components["schemas"]["ProductCategoryVo"]) {
      this._selectedParent = parent.id || -1;
    }
}
