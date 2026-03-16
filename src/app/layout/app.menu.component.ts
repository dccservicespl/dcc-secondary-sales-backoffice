import { Component, OnInit } from "@angular/core";
import { LayoutService } from "./service/app.layout.service";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-menu",
  templateUrl: "./app.menu.component.html",
})
export class AppMenuComponent implements OnInit {
  model: any[] = [];

  constructor(public layoutService: LayoutService) {}

  ngOnInit() {
    this.model = [
      {
        label: "User Management",
        items: [
          {
            label: "BA",
            icon: "pi pi-fw pi-users",
            routerLink: ["/ba"],
          },
          {
            label: "Sales Team",
            icon: "pi pi-fw pi-users",
            routerLink: ["/sales-team"],
          },
          {
            label: "Activities",
            icon: "pi pi-fw pi-chart-line",
            routerLink: ["/activities"],
          },
          {
            label: "Target",
            icon: "pi pi-fw pi-bolt",
            routerLink: ["/targets"],
          },
          // {
          //   label:"Change Request",
          //   icon:" pi pi-user-edit",
          //   routerLink:["/changeRequest"],
          // },
        ],
      },

      {
        label: "Product Management",
        items: [
          {
            label: "Products",
            icon: "pi pi-fw pi-tag",
            routerLink: ["/products"],
          },
          {
            label: "Damage",
            icon: "pi pi-fw pi-box",
            routerLink: ["/damage"],
          },
        ],
      },
      {
        label: "Outlet Management",
        items: [
          {
            label: "Outlets",
            icon: "pi pi-fw pi-desktop",
            routerLink: ["/counters"],
          },
          {
            label: "Outlet Stock",
            icon: "pi pi-fw pi-check-square",
            routerLink: ["/outlet-stock"],
          },
          {
            label: "Opening Stock",
            icon: "pi pi-sort",
            routerLink: ["/stock-entry"],
          },
          {
            label: "Opening Stock Edit Request",
            icon: "pi pi-fw pi-check-square",
            routerLink: ["/openingStock-edit"],
          },
          {
            label: "Distributor",
            icon: "pi pi-sitemap",
            routerLink: ["/distributor"],
          },
        ],
      },
      {
        label: "Purchas Management",
        items: [
          {
            label: "Purchases",
            icon: "pi pi-fw pi-credit-card",
            routerLink: ["/purchases"],
          },
          {
            label: "Purchases Return",
            icon: "pi pi-fw pi-truck",
            routerLink: ["/purchases-return"],
          },
          {
            label: "Purchase Edit Request",
            icon: "pi pi-fw pi-check-square",
            routerLink: ["/purchase-edits"],
          },
        ],
      },
      {
        label: "Sales Management",
        items: [
          {
            label: "Sales",
            icon: "pi pi-fw pi-dollar",
            routerLink: ["/sales"],
          },
          {
            label: "Sales-Return",
            icon: "pi pi-fw pi-inbox",
            routerLink: ["/sales-return"],
          },
          {
            label: "Sale Edit Request",
            icon: "pi pi-fw pi-check-square",
            routerLink: ["/sale-edits"],
          },
        ],
      },
      {
        label: "Beat Name Management",
        items: [
           {
          label: "Beat Name",
          icon: "pi pi-fw pi-tag",
          routerLink: ["/beat-name"],
        },
        {
          label: "Beat Change Request",
          icon: "pi pi-fw pi-slack",
          routerLink: ["/beat-change"],
        },
        {
          label:"TourPlan",
          icon:"pi pi-map",
          routerLink:["/tour-plan"],
        },
        // {
        //   label:"Order Management",
        //   icon:"pi pi-shopping-cart",
        //   routerLink:["/order"],
        // }
        ],
      },
      {
        label: "Report",
        items: [
          {
            label: "Reports",
            icon: "pi pi-file-excel",
            routerLink: ["/reports"],
          },
        ],
      },
    ];
  }
}
