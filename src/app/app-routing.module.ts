import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { NotfoundComponent } from "./demo/components/notfound/notfound.component";
import { AppLayoutComponent } from "./layout/app.layout.component";
import { AuthGuard } from "./shared/guards/auth-guard.guard";
import { LoginGuard } from "./shared/guards/login-guard.guard";
import { WebsocketService } from "./shared/service/websocket.service";

@NgModule({
  imports: [
    RouterModule.forRoot(
      [
        {
          path: "",
          component: AppLayoutComponent,
          canActivate: [AuthGuard],
          children: [
            {
              path: "ba",
              loadChildren: () =>
                import("./ba/ba.module").then((m) => m.BaModule),
            },
            {
              path: "sales-team",
              loadChildren: () =>
                import("./sales-team/sales-team.module").then(
                  (m) => m.SalesTeamModule
                ),
            },
            {
              path: "activities",
              loadChildren: () =>
                import("./activity/activity.module").then(
                  (m) => m.ActivityModule
                ),
            },
            {
              path: "targets",
              loadChildren: () =>
                import("./target/target.module").then((m) => m.TargetModule),
            },
            {
              path: "products",
              loadChildren: () =>
                import("./product-flat/product-flat.module").then(
                  (m) => m.ProductFlatModule
                ),
            },
            // {
            //   path: "products",
            //   loadChildren: () =>
            //     import("./product/product.module").then((m) => m.ProductModule),
            // },
            {
              path: "counters",
              loadChildren: () =>
                import("./counter/counter.module").then((m) => m.CounterModule),
            },
            {
              path: "outlet-stock",
              loadChildren: () =>
                import("./stocks/outlet/outlet.module").then(
                  (m) => m.OutletModule
                ),
            },
            {
              path: "purchases",
              loadChildren: () =>
                import("./stocks/purchase/purchase.module").then(
                  (m) => m.PurchaseModule
                ),
            },
            {
              path: "purchases-return",
              loadChildren: () =>
                import("./stocks/purchas-return/purchas-return.module").then(
                  (m) => m.PurchasReturnModule
                ),
            },
            {
              path: "damage",
              loadChildren: () =>
                import("./stocks/damage/damage.module").then(
                  (m) => m.DamageModule
                ),
            },
            {
              path: "purchase-edits",
              loadChildren: () =>
                import("./stock-edit/purchase-edit/purchase-edit.module").then(
                  (m) => m.PurchaseEditModule
                ),
            },
            {
              path: "sale-edits",
              loadChildren: () =>
                import("./stock-edit/sale-edit/sale-edit.module").then(
                  (m) => m.SaleEditModule
                ),
            },
            {
              path: "sales",
              loadChildren: () =>
                import("./stocks/sales/sales.module").then(
                  (m) => m.SalesModule
                ),
            },
            {
              path: "sales-return",
              loadChildren: () =>
                import("./stocks/sales-return/sales-return.module").then(
                  (m) => m.SalesReturnModule
                ),
            },
            {
              path: "stock-entry",
              loadChildren: () =>
                import("./stocks/stock-entry/stock-entry.module").then(
                  (m) => m.StockEntryModule
                ),
            },
            {
              path: "reports",
              loadChildren: () =>
                import("./report/report.module").then((m) => m.ReportModule),
            },
            {
              path: "beat-name",
              loadChildren: () =>
              import("./beat-name/beat-name.module").then((m) => m.BeatNameModule)
            },
            {
              path: "distributor",
              loadChildren: () =>
              import("./distributor/distributor.module").then((m) => m.DistributorModule)
            },
            {
              path:"openingStock-edit",
              loadChildren: () =>
              import("./stock-edit/opening-stock-edit/opening-stock-edit.module").then((m)=>m.OpeningStockEditModule)
            },
            {
              path: "tour-plan",
              loadChildren: () =>
              import("./tourplan/tourplan.module").then((m) => m.TourplanModule)
            },
            {
              path: "beat-change",
              loadChildren: () =>
              import("./stock-edit/beat-change-request/beat-change-request.module").then(
                (m) => m.BeatChangeRequestModule)
            },
            {
              path:"order",
              loadChildren:() =>
                import("./order/order.module").then((m)=>m.OrderModule)
            },
            {
              path: "changeRequest",
              loadChildren: () =>
              import("./change-request/change-request.module").then((m)=>m.ChangeRequestModule)
            },
            { path: "", redirectTo: "/auth/login", pathMatch: "full" },
          ],
        },
        {
          path: "auth",
          canActivate: [LoginGuard],
          loadChildren: () =>
            import("./auth/login/login.module").then((m) => m.LoginModule),
        },
        { path: "notfound", component: NotfoundComponent },
        { path: "**", redirectTo: "/notfound" },
      ],
      {
        scrollPositionRestoration: "enabled",
        anchorScrolling: "enabled",
        onSameUrlNavigation: "reload",
      }
    ),
  ],
  providers: [WebsocketService],
  exports: [RouterModule],
})
export class AppRoutingModule {}
