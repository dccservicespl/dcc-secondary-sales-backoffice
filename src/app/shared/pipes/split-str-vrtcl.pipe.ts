import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "splitStrVrtcl",
})
export class SplitStrVrtclPipe implements PipeTransform {
  transform(value: string, delim: string): string {
    if (!value) return "";
    return value.split(delim).reverse().join("\n");
  }
}
