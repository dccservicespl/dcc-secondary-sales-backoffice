import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Store } from "@ngrx/store";
import { Observable, Subject, debounceTime, of, takeUntil } from "rxjs";
import { components } from "../../api/models";
import { fromRootActions } from "../../store/root.action";
import { selectPriorUsersDataByType } from "../../store/root.selectors";

@Component({
  selector: "app-search-user-autocomplete",
  template: `
    <p-autoComplete
      class="mt-2 w-full"
      [placeholder]="placeholder"
      [suggestions]="suggestions"
      [formControl]="control"
      (completeMethod)="search($event)"
      field="fullName"
    >
    </p-autoComplete>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchUserAutocomplete implements OnInit, OnDestroy {
  @Input("control") control!: FormControl;
  options$!: Observable<components["schemas"]["UserDetailsVo"][]>;
  @Input("placeholder") placeholder!: string;
  @Input("userType") userType!: number;
  searchPayload!: components["schemas"]["UserSearchInputVo"] | null;
  suggestions!: components["schemas"]["UserDetailsVo"][];
  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {
    this.userType = 0;
    this.searchPayload = null;
    this.placeholder = "";
    this.suggestions = [];
    this.componentDestroyed$ = new Subject();
    this.control = new FormControl("");
    this.options$ = this.store.select(
      selectPriorUsersDataByType(this.userType)
    );

    // Create an observable that listens to the store changes based on the userType.
  }

  ngOnInit(): void {
    this.options$
      .pipe(takeUntil(this.componentDestroyed$))
      .subscribe((data) => {
        this.suggestions = data;
      });
  }

  search($event: any) {
    of($event)
      .pipe(takeUntil(this.componentDestroyed$), debounceTime(500))
      .subscribe((controlValue) => {
        this.store.dispatch(
          fromRootActions.searchUser({
            payload: {
              fullName: controlValue.query,
              userType: this.userType === 0 ? undefined : this.userType,
            },
          })
        );
      });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["userType"]) {
      this.options$ = this.store.select(
        selectPriorUsersDataByType(this.userType)
      );
      this.options$
        .pipe(takeUntil(this.componentDestroyed$))
        .subscribe((data) => (this.suggestions = data));
    }
  }

  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();
  }
}
