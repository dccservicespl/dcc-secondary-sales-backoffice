import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "ellipsis",
})
export class EllipsisPipe implements PipeTransform {
  transform(value: string, end: number) {
    if (typeof value !== "string") return "";
    return value.length > end ? value.substring(0, end - 1) + "..." : value;
  }
}
