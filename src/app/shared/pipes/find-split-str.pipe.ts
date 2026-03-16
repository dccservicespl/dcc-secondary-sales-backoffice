import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "findSplitStr",
})
export class FindSplitStrPipe implements PipeTransform {
  transform(
    value: string,
    param: string,
    delim1: string,
    delim2: string,
    part: "first" | "last"
  ): string {
    const strArr = value.split(delim1);
    const filteredArr = strArr.filter((_) => _.includes(param));
    
    if (filteredArr.length === 0) {
      return "";
    }

    if (part === "first") {
      const initialLogin = filteredArr[0];
      return initialLogin.split(delim2)[1] || "";
    } else if (part === "last") {
      const lastLogout = filteredArr.pop();
      return lastLogout ? lastLogout.split(delim2)[1] || "" : "";
    }
    
    return "";
  }
}

