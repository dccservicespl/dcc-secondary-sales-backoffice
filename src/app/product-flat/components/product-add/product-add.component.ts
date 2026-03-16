import { Component, Input } from "@angular/core";
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { ApiService, components } from "@ojb/shared";
import { Observable, Subject, takeUntil } from "rxjs";
import { fromProductActions } from "../../store/product.actions";
import { selectCurrentProduct } from "../../store/product.selectors";

@Component({
  selector: "app-product-add",
  templateUrl: "./product-add.component.html",
  styleUrls: ["./product-add.component.scss"],
})
export class ProductAddComponent {
  imagesToBeUploaded: any[] = [];
  videoLinks = new FormArray([new FormControl("")]);
  units = ["ml", "gm"];
  qty = 1;
  arr = [1, 2, 3];
  productForm!: FormGroup;
  _selectedParent: number;
  _productId!: string | null;
  _chosenImageFiles!: File[];
  _chosenDocFiles!: File[];
  currentProduct$!: Observable<any>;

  componentDestroyed$$!: Subject<boolean>;

  @Input("closeDialogFn") closeDialogFn!: () => void;

  constructor(
    private store: Store,
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private apiService: ApiService
  ) {
    this.closeDialogFn = () => {};
    this._selectedParent = -1;
    this.buildForm();
    this._productId = null;
    this.componentDestroyed$$ = new Subject();
    this.currentProduct$ = this.store.select(selectCurrentProduct);
    this._chosenImageFiles = [];
    this._chosenDocFiles = [];
  }
  ngOnInit() {
    this.videoLinks.removeAt(0);
    this._productId = this.activatedRoute.snapshot.paramMap.get("id");
    this._productId
      ? this.store.dispatch(
          fromProductActions.fetchCurrentProduct({ id: this._productId })
        )
      : null;
    // this.currentProduct$
    //   .pipe(takeUntil(this.componentDestroyed$$))
    //   .subscribe((data) => (data ? this.patchForm(data) : null));
  }

  buildForm() {
    this.productForm = this.fb.group({
      id: [null],
      division: [null, Validators.required],
      code: [null, Validators.required],
      primaryCategory: [null, Validators.required],
      secondaryCategory: [null, Validators.required],
      name: [null, Validators.required],
      ptr: [null],
      ptd: [null],
      mrp: [null, Validators.required],
      unit: [null, Validators.required],
      size: [null, Validators.required],
      packagingType: [null],
      minBatchQty: [null],
    });
  }

  patchForm(data: any) {
    this.productForm.patchValue({
      ...data,
    });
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

  uploadMedia() {
    console.log("payload: ", this.videoLinks.value);
    // return;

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
  addLink() {
    this.videoLinks.push(new FormControl(""));
  }

  removeLink(idx: number) {
    this.videoLinks.removeAt(idx);
  }

  downloadMedia(url: string) {
    this.store.dispatch(fromProductActions.download({ link: url }));
  }

  primaryCategorySelected(parent: components["schemas"]["ProductCategoryVo"]) {
    this._selectedParent = parent.id || -1;
  }
  clearAndCloseForm = () => {
    this.productForm.reset();
    this.closeDialogFn();
  };
  saveProductData = () => {
    this.store.dispatch(
      fromProductActions.saveProductData({
        payload: this.productForm.value,
        successCallback: this.clearAndCloseForm,
      })
    );
  };
  ngOnDestroy() {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
}
