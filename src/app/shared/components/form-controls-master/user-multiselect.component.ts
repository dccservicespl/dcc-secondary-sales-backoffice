import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
  SimpleChanges,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { Fzf } from "fzf";
import { Observable, Subject, takeUntil } from "rxjs";
import { components } from "../../api/models";
import { fromRootActions } from "../../store/root.action";
import { selectPriorUsersDataByType } from "../../store/root.selectors";

@Component({
  selector: "app-user-multiselect",
  template: `
    <p-multiSelect
      [options]="suggestions"
      [formControl]="control"
      [filter]="true"
      filterBy="fullName,userCred.username"
      optionLabel="fullName"
      class="w-full"
      placeholder="Search users"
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
    </p-multiSelect>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
// (onFilter)="search($event)"
export class UserMultiselectComponent implements OnInit {
  @Input("control") control!: FormControl;
  @Input("options") options$!: Observable<
    components["schemas"]["UserDetailsVo"][]
  >;
  @Input("userType") userType!: number;

  suggestions!: components["schemas"]["UserDetailsVo"][];
  options!: components["schemas"]["UserDetailsVo"][];
  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {
    this.userType = 0;
    this.suggestions = [];
    this.options = [];
    this.options$ = this.store.select(
      selectPriorUsersDataByType(this.userType)
    );
    this.componentDestroyed$ = new Subject();
    this.control = new FormControl("");
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromRootActions.searchUser({
        payload: {
          userType: this.userType === 0 ? undefined : this.userType,
        },
      })
    );
    this.options$
      .pipe(takeUntil(this.componentDestroyed$))
      .subscribe((data) => {
        this.suggestions = data;
        this.options = data;
      });
  }

  search($event: any) {
    const list = new Fzf(this.options, {
      selector: (item) => `${item.fullName}`, // bcde (2)
    });
    this.suggestions = list.find($event.filter).map((_) => _.item);
    return;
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
      this.options$
        .pipe(takeUntil(this.componentDestroyed$))
        .subscribe((data) => {
          this.suggestions = data;
          this.options = data;
        });
    }
  }

  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();
  }
}
