import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { fromChangeRequestAtions } from '../../store/change-request.actions';
import { log } from 'console';
import { Observable } from 'rxjs';
import { selectPage, selectPaginatedData, selectSize } from '../../store/change-request.selectors';
import { components } from '@ojb/shared';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-change-request-list',
  templateUrl: './change-request-list.component.html',
  styleUrls: ['./change-request-list.component.scss']
})
export class ChangeRequestListComponent {
  
  page$!: Observable<number>;
  size$!: Observable<number>;
  requestList$!: Observable<components["schemas"]["RequestManagementVo"][]>;
  requestId!:number;
  reqApproveReject!:FormGroup;
  _isShow$ = false;




  constructor(  private store: Store,private fb: FormBuilder,) { 

    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.requestList$ =this.store.select(selectPaginatedData);

    this.buildApproveRejectform();
    
  }
  

  ngOnInit(): void {
    console.log("Enter ngOnInt");
    
   this.store.dispatch(  
    fromChangeRequestAtions.fetch({payload:{page:1,size:10}})
   );
  //  this.patchFilters();
  }

 buildApproveRejectform(){
  this.reqApproveReject =this.fb.group({
    comment:[null],
  });
 }

 modalvisible(request:components["schemas"]["RequestManagementVo"]){
  this._isShow$ = true
  this.requestId = request.id!;
  console.log(this.requestId);
  
 }

 onApprovedOrRejectClick(status:string){
  console.log(this.requestId);
  console.log(status);
  this.store.dispatch(
    fromChangeRequestAtions.changeStatus({
      payload:{id:this.requestId, approvalStatus:status}
    })
  );
  this._isShow$=false

 }

}
