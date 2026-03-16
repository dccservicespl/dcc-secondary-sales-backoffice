import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { BeatMultiSelect } from "./components/form-controls-master/beat-multiselect-dropdown.component";
import { BeatNameDropdown } from "./components/form-controls-master/beat-name-dropdown.component";
import { CategoryDropdownComponent } from "./components/form-controls-master/category-dropdown.component";
import { DistributorAssociatedNameComponent } from "./components/form-controls-master/distributor-associated-name.component";
import { DistributorDropdownComponent } from "./components/form-controls-master/distributor-dropdown.component";
import { GenericMasterDropdownComponent } from "./components/form-controls-master/generic-master-dropdown.component";
import { OutletAutocomplete } from "./components/form-controls-master/outlet-autocomplete.component";
import { OutletDropdown } from "./components/form-controls-master/outlet-dropdown.component";
import { OutletMultiselectComponent } from "./components/form-controls-master/outlet-multiselect.component";
import { PriorityUserTypeDropdownComponent } from "./components/form-controls-master/priority-usertype-dropdown.component";
import { ProductCategoryDropdownComponent } from "./components/form-controls-master/product-category-dropdown.component";
import { RegionAutocompleteComponent } from "./components/form-controls-master/region-autocomplete.component";
import { SearchUserAutocomplete } from "./components/form-controls-master/search-user-autocomplete.component";
import { SearchUserDropdown } from "./components/form-controls-master/search-user-dropdown.component";
import { UserMultiselectComponent } from "./components/form-controls-master/user-multiselect.component";
import { UserTypeDropdownComponent } from "./components/form-controls-master/user-type-dropdown.component";
import { CamelPipe } from "./pipes/camel.pipe";
import { EllipsisPipe } from "./pipes/ellipsis.pipe";
import { FindSplitStrPipe } from "./pipes/find-split-str.pipe";
import { FormControlPipe } from "./pipes/form-control.pipe";
import { MomentPipe } from "./pipes/moment.pipe";
import { SplitStrVrtclPipe } from "./pipes/split-str-vrtcl.pipe";
import { SplitStrPipe } from "./pipes/split-str.pipe";
import { PrimeNgModule } from "./primeng.module";
import { RootEffects } from "./store/root.effects";
import { SharedReducer } from "./store/root.reducer";
import { BeatTypeDropdown } from "./components/form-controls-master/beat-type-dropdown.component";
@NgModule({
  declarations: [
    EllipsisPipe,
    BeatNameDropdown,
    BeatTypeDropdown,
    RegionAutocompleteComponent,
    FormControlPipe,
    UserTypeDropdownComponent,
    GenericMasterDropdownComponent,
    OutletAutocomplete,
    PriorityUserTypeDropdownComponent,
    SearchUserAutocomplete,
    OutletMultiselectComponent,
    SearchUserDropdown,
    SplitStrPipe,
    SplitStrVrtclPipe,
    CamelPipe,
    UserMultiselectComponent,
    FindSplitStrPipe,
    OutletDropdown,
    MomentPipe,
    CategoryDropdownComponent,
    ProductCategoryDropdownComponent,
    BeatMultiSelect,
    DistributorDropdownComponent,
    DistributorAssociatedNameComponent,
    BeatMultiSelect,
  ],

  imports: [
    CommonModule,
    PrimeNgModule,
    ReactiveFormsModule,
    StoreModule.forFeature("root", SharedReducer),
    EffectsModule.forFeature([RootEffects]),
  ],
  exports: [
    EllipsisPipe,
    FormControlPipe,
    BeatNameDropdown,
    BeatTypeDropdown,
    RegionAutocompleteComponent,
    UserTypeDropdownComponent,
    GenericMasterDropdownComponent,
    OutletAutocomplete,
    PriorityUserTypeDropdownComponent,
    SearchUserAutocomplete,
    OutletMultiselectComponent,
    SearchUserDropdown,
    SplitStrPipe,
    SplitStrVrtclPipe,
    CamelPipe,
    UserMultiselectComponent,
    FindSplitStrPipe,
    OutletDropdown,
    CategoryDropdownComponent,
    ProductCategoryDropdownComponent,
    BeatMultiSelect,
    DistributorDropdownComponent,
    DistributorAssociatedNameComponent,
    MomentPipe,
    BeatMultiSelect,
    DistributorAssociatedNameComponent,
  ],
})
export class SharedModule {}
