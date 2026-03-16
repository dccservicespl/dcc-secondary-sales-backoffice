import { Injectable } from "@angular/core";

@Injectable({ providedIn: "root" })
export class CacheService {
  private treeCache!: any[];

  constructor() {
    this.treeCache = [];
  }

  push = (key: string, value: any) => {
    if (this.contains(key)) {
      this.treeCache = this.treeCache.filter((item) => item.key !== key);
      this.treeCache.push({ key, value });
    } else this.treeCache.push({ key, value });

    return this.treeCache;
  };

  get = (key: string) => {
    if (this.contains(key)) {
      const filtered = this.treeCache.filter((item) => item.key === key);
      if (filtered.length > 1) throw new Error("Duplicate key exists.");
      return filtered[0];
    }
    throw new Error("Key not found.");
  };

  delete = (key: string) => {
    if (!this.contains(key)) throw new Error("No key exists.");
    this.treeCache = this.treeCache.filter((item) => item.key !== key);
    return this.treeCache;
  };

  contains = (key: string) => {
    return this.treeCache.filter((item) => item.key === key).length > 0;
  };

  clear = () => (this.treeCache = []);
}
