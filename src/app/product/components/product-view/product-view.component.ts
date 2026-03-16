import { Component } from "@angular/core";
import { FormArray, FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import {
  fadeInOnEnterAnimation,
  fadeOutOnLeaveAnimation,
  slideInRightOnEnterAnimation,
} from "angular-animations";

@Component({
  selector: "app-product-view",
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
  units = ["PCS"];
  size = ["ML", "GM"];
  qty = 1;

  productForm!: FormGroup;

  constructor(private store: Store, private fb: FormBuilder) {
    this.buildForm();
  }
  ngOnInit() {
    this.productForm.valueChanges.subscribe((data) => console.log(data));
  }

  buildForm() {
    this.productForm = this.fb.group({ productDivision: [null] });
    this.productForm.get("");
  }

  //TODO: url sanitization.
  onUpload = ($event: any) => {
    this.imagesToBeUploaded.push($event.currentFiles as File[]);

    const files = $event.currentFiles;
    console.log("Files to be uploaded: ", files);
  };

  convertToBlob(file: File) {
    return URL.createObjectURL(file);
  }

  addLink() {
    this.videoLinks.push(new FormControl(""));
  }

  removeLink(idx: number) {
    this.videoLinks.removeAt(idx);
  }
}
