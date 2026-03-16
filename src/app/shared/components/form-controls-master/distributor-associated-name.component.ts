import { ChangeDetectionStrategy, Component, Input, SimpleChanges } from '@angular/core';
import { Observable, Subject ,of} from 'rxjs';
import { components } from '../../api/models';
import { FormControl } from '@angular/forms';
import { Store } from '@ngrx/store';
import { fromRootActions } from '../../store/root.action';
import { selectAssociatedName, selectDistributor } from '../../store/root.selectors';

@Component({
  selector: 'app-distributor-associated-name',
  template: `
  <p-dropdown
  class = "mt-2 w-full"
  placeholder = "Search Associated Name"
  [options] = "(options$ | async) || []"
  optionLabel = "userFullName"
  [formControl]="control"
  [filter]="true"
  filterBy="userFullName"
 >
 <ng-template let-item pTemplate="item">
     <div class="flex align-items-center gap-2">
       {{ item.userFullName}}
     </div>
   </ng-template> 
 </p-dropdown>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DistributorAssociatedNameComponent {
  @Input("control") control!: FormControl;
  @Input("options") options$!: Observable<components["schemas"]["DistributorVo"][]>;

  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {

    this.componentDestroyed$ = new Subject();
    this.control = new FormControl("");

  }

  ngOnInit(): void {
    this.store.dispatch(
      fromRootActions.searchAssociatedName({
        payload: {active: "ACTIVE"},
      })
    );
    this.options$ = this.store.select(selectAssociatedName) || of([]);


  }

  ngOnChanges(changes: SimpleChanges): void { }
  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();

  }


}
