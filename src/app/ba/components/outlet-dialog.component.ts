import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
} from "@angular/core";
import { Store } from "@ngrx/store";
import { components } from "@ojb/shared";
import { Observable } from "rxjs";
import { fromBaActions } from "../store/ba.actions";
import { selectCurrentOutletAssociation } from "../store/ba.selectors";

@Component({
  selector: "app-outlet-dialog",
  styleUrls: ["./outlet-dialog.component.scss"],
  template: `
    <div>
      <div>
        <h4 class="desc_header">Members associated with outlet:</h4>
        <p class="mt-2 desc_item">
          {{ outlet?.outletName + "[ " + outlet?.outletCode + " ]" }}
        </p>
      </div>
      <div class="mt-4">
        <div
          *ngFor="let assc of currentAssociations$ | async"
          class="item_member_container"
        >
          <div class="flex justify-content-between align-items-center  ">
            <div>
              <h4 class="item_member_name">
                {{ assc?.associatedUserFullName }}
              </h4>
            </div>
            <div class="action-btn-tertiary">
              <button
                pButton
                icon="pi pi-trash"
                (click)="removeAssc(assc?.associationId)"
              ></button>
            </div>
          </div>
        </div>
        <div class=" flex justify-content-between align-items-center ">
          <div>
            <h4 class="item_new_member_header">{{ newAssociation }}</h4>
          </div>
        </div>
      </div>
      <div class="mt-4 flex justify-content-end">
        <button pButton label="Proceed" (click)="closeDialog()"></button>
        <div class="action-btn-tertiary ml-3">
          <button pButton label="Cancel" (click)="closeDialog()"></button>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OutletDialogComponent implements OnInit {
  @Input("outlet") outlet: components["schemas"]["OutletVo"] | undefined;
  @Input("newAssociation") newAssociation: string | undefined;
  @Input("closeDialogCallback") closeDialogCallback!: () => void;
  @Input("proceedCallback") proceedCallback!: () => void;
  currentAssociations$!: Observable<any[]>;

  constructor(private store: Store) {
    this.currentAssociations$ = this.store.select(
      selectCurrentOutletAssociation
    );
  }

  ngOnInit() {}

  removeAssc(asscId: number) {
    this.store.dispatch(
      fromBaActions.removeOutletAssociation({
        asscId,
        outletId: this.outlet?.id || 0,
      })
    );
  }

  closeDialog() {
    this.store.dispatch(fromBaActions.clearAssociationState());
    this.closeDialogCallback();
  }
}
