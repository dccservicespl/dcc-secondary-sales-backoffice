import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "splitStr",
})
export class SplitStrPipe implements PipeTransform {
  transform(value: string, delim: string, part: "last" | "first"): string {
    if (!value) return "";
    return part === "first" ? value.split(delim)[0] : value.split(delim)[-1];
  }
}
