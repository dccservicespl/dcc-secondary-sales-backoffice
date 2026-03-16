import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { Loading } from "notiflix";
import { MessageService } from "primeng/api";
import { EMPTY, catchError, concatMap, map, switchMap, tap } from "rxjs";
import { ApiService } from "../api/api.service";
import { AuthService } from "../service/auth.service";
import { MasterDataService } from "../service/master-data.service";
import { fromRootActions } from "./root.action";

@Injectable()
export class RootEffects {
  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private authService: AuthService,
    private masterDataService: MasterDataService,
    private messageService: MessageService,
    private store: Store,
    private router: Router
  ) {}

  loadStates = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.loadStates),
      switchMap((action) =>
        this.apiService.fetchStatesByCountry(action.countryId).pipe(
          map((res: any) =>
            fromRootActions.loadStatesSuccess({
              states: res.map((item: any) => item.name),
            })
          )
        )
      )
    )
  );
  login = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.login),
      tap((_) => Loading.pulse()),
      switchMap((action) =>
        this.authService.login(action.payload).pipe(
          map((res: any) => {
            Loading.remove();
            return fromRootActions.loginSuccess({ data: res });
          }),
          catchError((err) => {
            const error = err?.error;
            Loading.remove();
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error?.message || "",
                msgBoxKey: "auth-message-box",
              })
            );
            return EMPTY;
          })
        )
      )
    )
  );

  refresh = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.refresh),
      switchMap(() =>
        this.authService
          .refreshUser()
          .pipe(map((res) => fromRootActions.refreshSuccess()))
      )
    )
  );
  loginSuccess = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.loginSuccess),
      map((action: any) => {
        console.log("login res: ", action.data.data.token);

        localStorage.setItem("jwt", action.data.data.token);
        localStorage.setItem("refresh", action.data.data.refreshToken);
        this.router.navigateByUrl("ba");
        // setTimeout(() => this.router.navigate(["ba"]), 200);
        return fromRootActions.emptyAction();
      })
    )
  );

  loadUser = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.loadUser, fromRootActions.loginSuccess),
      switchMap((_) =>
        this.authService.fetchUser().pipe(
          map((res: any) => {
            const user = res.data;
            localStorage.setItem("id", user.id);
            localStorage.setItem("type", user.userType?.userType);
            return fromRootActions.loadUserSuccess({
              data: res.data,
            });
          }),
          catchError((err) => {
            const error = err.error;
            Loading.remove();
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        )
      )
    )
  );

  loadDivisions = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.loadDivisions),
      switchMap((_) =>
        this.masterDataService.fetchDivisions().pipe(
          map((res: any) => {
            return fromRootActions.loadDivisionsSuccess({
              data: res,
            });
          }),
          catchError((err) => {
            const error = err.error;
            Loading.remove();
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        )
      )
    )
  );

  loadBeats = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.loadBeatName),
      switchMap((_) =>
        this.masterDataService.getBeats().pipe(
          map((res: any) => {
            return fromRootActions.loadBeatNameSuccess({
              data: res.data,
            });
          }),
          catchError((err) => {
            const error = err.error;
            Loading.remove();
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        )
      )
    )
  );
  loadUsertypes = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.loadUsertypes),
      switchMap((payload) =>
        this.masterDataService.fetchUserTypes(payload.formType).pipe(
          map((res: any) =>
            fromRootActions.loadUsertypesSuccess({
              data: res.data,
            })
          ),
          catchError((err) => {
            console.log(err);

            const error = err.error;
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        )
      )
    )
  );

  loadDropdownMaster = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.loadDropdownMaster),
      concatMap((payload) =>
        this.masterDataService.fetchDropdownMaster(payload.fieldType).pipe(
          map((res: any) => {
            const data: any[] = res.data;
            if (data.length === 0)
              return fromRootActions.loadDropdownMasterSuccess({
                fieldType: "",
                data: res.data,
              });

            return fromRootActions.loadDropdownMasterSuccess({
              fieldType: res.data[0].fieldType,
              data: res.data,
            });
          }),
          catchError((err) => {
            const error = err.error;
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        )
      )
    )
  );

  searchOutlet = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.searchOutlet),
      concatMap((action) =>
        this.masterDataService.searchOutlet(action.payload).pipe(
          map((res: any) =>
            fromRootActions.searchOutletSuccess({ data: res.data })
          ),
          catchError((err) => {
            const error = err.error;
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        )
      )
    )
  );

  searchDistributor = createEffect(() =>
  this.actions$.pipe(
    ofType(fromRootActions.searchDistributor),
    concatMap((action) =>
    this.masterDataService.searchDistributor(action.payload).pipe(
      map((res: any) =>
        fromRootActions.searchDistributorSuccess({data: res.data})
      ),
      catchError((err) =>{
        const error = err.error;
        this.store.dispatch(
          fromRootActions.errorOccured({
            message : error.message || "",
            msgBoxKey : "root-msg-box",
          })
        );
        return EMPTY;
      })
    ))
  )
  )

  searchAssociatedName = createEffect(() => 
  this.actions$.pipe(
    ofType(fromRootActions.searchAssociatedName),
    concatMap((action) =>
    this.masterDataService.searchDistributor(action.payload).pipe(
      map((res : any) =>
      fromRootActions.searchAssociatedNameSccess({data: res.data})
      ),
      catchError((err) =>{
        const error = err.error;
        this.store.dispatch(
          fromRootActions.errorOccured({
            message : error.message || "",
            msgBoxKey : "root-msg-box",
          })
        );
        return EMPTY;
      })

    )
    )
  ))

  fetchPriorUserTypes = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.fetchPriorUserTypes),
      concatMap((action) =>
        this.masterDataService.fetchPriorUserTypes(action.priority).pipe(
          map((res: any) =>
            fromRootActions.fetchPriorUserTypesSuccess({
              priority: action.priority,
              data: res.data,
            })
          ),
          catchError((err) => {
            const error = err.error;
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        )
      )
    )
  );
  serchUser = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.searchUser),
      concatMap((action) =>
        this.masterDataService.searchUser(action.payload).pipe(
          map((res: any) =>
            fromRootActions.searchUserSuccess({
              userType: action.payload.userType || 0,
              data: res.data,
            })
          ),
          catchError((err) => {
            const error = err.error;
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        )
      )
    )
  );

  logout = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.logout),
      map(() => {
        this.authService.logout();
        return fromRootActions.emptyAction();
      })
    )
  );
  errorOccured = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.errorOccured),
      map((action) => {
        console.log("err", action);

        this.messageService.clear();
        this.messageService.add({
          severity: "error",
          detail: action.message,
          key: action.msgBoxKey,
        });
        return fromRootActions.emptyAction();
      })
    )
  );

  searchProductCategory = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.searchProductCategory),
      concatMap((action) => {
        console.log("Action dispatched:", action);
        return this.masterDataService.searchProductCategory(action.parent).pipe(
          map((res: any) => {
            console.log("Response from service:", res);
            return fromRootActions.searchProducrCategorySuccess({
              parent: action.parent,
              data: res.data,
            });
          }),
          catchError((err) => {
            // console.error("Error occurred:", err);
            const error = err.error;
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        );
      })
    )
  );

  searchProductCategoryList = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.categoryListItem),
      concatMap((action) => {
        console.log("Action dispatched:", action);
        return this.masterDataService.searchProductCategory(action.parent).pipe(
          map((res: any) => {
            console.log("Response from service:", res);
            return fromRootActions.CategoryListItemSuccess({
              parent: action.parent,
              data: res.data,
            });
          }),
          catchError((err) => {
            // console.error("Error occurred:", err);
            const error = err.error;
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        );
      })
    )
  );

  loadBeatTypes = createEffect(() =>
    this.actions$.pipe(
      ofType(fromRootActions.loadBeatTypeName),
      switchMap((_) =>
        this.masterDataService.getBeatTypes().pipe(
          map((res: any) => {
            console.log("From effects",res.data);
            
            return fromRootActions.loadBeatTypeNameSuccess({
              data: res.data,
            });
          }),
          catchError((err) => {
            const error = err.error;
            Loading.remove();
            this.store.dispatch(
              fromRootActions.errorOccured({
                message: error.message || "",
                msgBoxKey: "root-msg-box",
              })
            );
            return EMPTY;
          })
        )
      )
    )
  );
}
