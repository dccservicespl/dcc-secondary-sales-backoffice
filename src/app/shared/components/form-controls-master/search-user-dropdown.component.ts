import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { Observable, Subject } from "rxjs";
import { components } from "../../api/models";
import { fromRootActions } from "../../store/root.action";
import { selectPriorUsersDataByType } from "../../store/root.selectors";

@Component({
  selector: "app-search-user-dropdown",
  template: `
    <div style="display: flex; align-items: center; position: relative;">
      <p-dropdown
        class="mt-2 w-full"
        [readonly]="(options$ | async)?.length === 0"
        [placeholder]="placeholder"
        [options]="(options$ | async) || []"
        [formControl]="control"
        [filter]="true"
        filterBy="fullName,userCred.username"
        optionLabel="fullName"
        [virtualScroll]="true"
        [virtualScrollItemSize]="38"
      >
        <ng-template let-user pTemplate="item">
          <div class="flex align-items-center gap-2">
            <div>
              {{
                user.fullName +
                  " [" +
                  user.userCred?.username?.split("@")[0] +
                  "] "
              }}
            </div>
          </div>
        </ng-template>
      </p-dropdown>
      <span
        *ngIf="(options$ | async)?.length === 0"
        style="
    position: absolute;
    right: 10px;
    top: 14px;
"
      >
        <i class="pi pi-spin pi-spinner" style="font-size: 1.6rem"></i>
      </span>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchUserDropdown implements OnInit, OnDestroy {
  @Input("control") control!: FormControl;
  @Input("placeholder") placeholder!: string;
  @Input("userType") userType!: number;
  @Input("multiple") multiple?: boolean;

  options$!: Observable<components["schemas"]["UserDetailsVo"][]>;
  searchPayload!: components["schemas"]["UserSearchInputVo"] | null;
  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store, private changeDetector: ChangeDetectorRef) {
    this.userType = 0;
    this.searchPayload = null;
    this.placeholder = "";
    this.componentDestroyed$ = new Subject();
    this.control = new FormControl("");
    this.options$ = this.store.select(
      selectPriorUsersDataByType(this.userType)
    );
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromRootActions.searchUser({
        payload: {
          userType: this.userType === 0 ? undefined : this.userType,
        },
      })
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["userType"]) {
      this.store.dispatch(
        fromRootActions.searchUser({
          payload: {
            userType: this.userType === 0 ? undefined : this.userType,
          },
        })
      );
      this.options$ = this.store.select(
        selectPriorUsersDataByType(this.userType)
      );
    }
  }

  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();
  }
}
