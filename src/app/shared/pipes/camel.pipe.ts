import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "camel",
})
export class CamelPipe implements PipeTransform {
  transform(value: string, ...args: unknown[]) {
    return value
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }
}
