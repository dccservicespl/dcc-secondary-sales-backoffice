import { Injectable } from "@angular/core";
import { TreeNode } from "primeng/api";

@Injectable({
  providedIn: "root",
})
export class TreeService {
  constructor() {}

  traverseAndTransform = (root: any, transform: (node: any) => any) => {
    transform(root);
    if (root.children && root.children.length > 0) {
      root.children.map((node: any) => {
        this.traverseAndTransform(node, transform);
        console.log("Nooode: ", node);
      });
    }
  };

  parent = (node: any) => {
    return node.parent;
  };
  isParent = (node: any) => {
    if (!node.parent) return true;
    return false;
  };

  expand(root: TreeNode, isExpand: boolean, depth: number) {
    root.expanded = isExpand;
    if (root.children && depth !== 0) {
      root.children.forEach((childNode) => {
        this.expand(childNode, isExpand, depth - 1);
      });
    }
  }
}
