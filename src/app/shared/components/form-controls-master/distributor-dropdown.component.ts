
import { ChangeDetectionStrategy, Component, Input, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { Store, select } from '@ngrx/store';
import { IReportOptions } from 'notiflix';
import { IRootState } from '../../store/root.state';
import { FormControl } from '@angular/forms';
import { Observable, Subject, debounceTime, of, takeUntil } from 'rxjs';
import { components } from '../../api/models';
import { fromRootActions } from '../../store/root.action';
import { Frame } from 'stompjs';
import { selectDistributor } from '../../store/root.selectors';

@Component({
  selector: 'app-distributor-dropdown',
  template: `
  <p-dropdown
     class = "mt-2 w-full"
     placeholder = "Search Distributor"
     [options] = "(options$ | async) || []"
     optionLabel = "distributorName"
     [formControl]="control"
      [filter]="true"
      filterBy="distributorName"
    >
    <ng-template let-item pTemplate="item">
        <div class="flex align-items-center gap-2">
          {{ item.distributorName}}
        </div>
      </ng-template> 
    </p-dropdown>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DistributorDropdownComponent {
  @Input("control") control!: FormControl;
  @Input("options") options$!: Observable<components["schemas"]["DistributorVo"][]>;

  componentDestroyed$!: Subject<boolean>;

  constructor(private store: Store) {

    this.componentDestroyed$ = new Subject();
    this.control = new FormControl("");

  }
  ngOnInit(): void {
    this.store.dispatch(
      fromRootActions.searchDistributor({
        payload: { active: "ACTIVE" },
      })
    );
    this.options$ = this.store.select(selectDistributor) || of([]);


  }

  ngOnChanges(changes: SimpleChanges): void { }
  ngOnDestroy(): void {
    this.componentDestroyed$.next(true);
    this.componentDestroyed$.complete();

  }

}
