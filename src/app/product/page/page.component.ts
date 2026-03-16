import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from "@angular/core";
import {
  ActivatedRoute,
  NavigationEnd,
  NavigationStart,
  Router,
} from "@angular/router";
import { TreeNode } from "primeng/api";
import { cloneDeep } from "lodash";
import { Observable, Subject, filter, takeUntil } from "rxjs";
import { ProductService } from "../service/product.service";
import { Store } from "@ngrx/store";
import { fromProductActions } from "../store/product.action";
import { selectProductTree } from "../store/product.selector";
import { NodeType } from "../store/product.state";
import { LayoutService } from "src/app/layout/service/app.layout.service";
import { TreeService } from "../service/tree.service";
import { CacheService } from "../service/cache.service";
import { fromRootActions } from "@ojb/shared";

@Component({
  selector: "app-page",
  templateUrl: "./page.component.html",
  styleUrls: ["./page.component.scss"],
})
export class PageComponent implements OnInit, OnDestroy {
  products$!: Observable<any>;
  productData!: any[];
  selectedNodes?: TreeNode[] = [];
  componentDestroyed$$!: Subject<boolean>;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private cacheService: CacheService,
    private layoutService: LayoutService,
    private store: Store,
    private treeService: TreeService
  ) {
    this.componentDestroyed$$ = new Subject();
    this.products$ = this.store.select(selectProductTree);
  }

  ngOnInit(): void {
    this.router.events
      .pipe(
        takeUntil(this.componentDestroyed$$),
        filter((event) => event instanceof NavigationEnd)
      )
      .subscribe((_) => this.patchRoutesToTreeNodes());
    this.layoutService.onMenuToggle();
    this.store.dispatch(fromProductActions.loadProduct());
    this.patchProductTree();
  }

  patchProductTree() {
    this.products$
      .pipe(takeUntil(this.componentDestroyed$$))
      .subscribe((data) => {
        this.productData = cloneDeep(data);
        this.productData.forEach((data) =>
          this.treeService.expand(data, true, 0)
        );
      });
  }

  patchRoutesToTreeNodes() {
    const currentUrl = this.router.url;
    this.selectedNodes = [];
    this.selectedNodes?.push(this.cacheService.get(currentUrl).value);
    console.log(this.selectedNodes);
  }

  onSelect($event: any) {
    console.log(this.selectedNodes);

    if ($event.node.data) {
      this.router.navigate([$event.node.data.url]);
      this.treeService.expand($event.node, true, 0);
    }
  }

  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
}
