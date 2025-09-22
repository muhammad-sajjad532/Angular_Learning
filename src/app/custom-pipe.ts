import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({
  name: 'custom'
})
export class CustomPipe implements PipeTransform {

  private DatePipe = new DatePipe("en-US");
  

  transform(value: any, ...args: unknown[]): unknown {

    return this.DatePipe.transform(value, "MM/dd/yyyy");

    //if(value == "" || value == null || value == undefined) {
     // return "No Data";
    //} else {
     // return value ? "+91" + value : value;
   // }

  }

}
