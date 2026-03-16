import { Pipe, PipeTransform } from "@angular/core";
import * as moment from "moment-timezone";

@Pipe({
  name: "moment",
})
export class MomentPipe implements PipeTransform {
  transform(value: string, format: string, zone: string): unknown {
    console.log(value);

    const date = value + "Z";
    return moment(date).tz(zone).format(format);
  }
}
