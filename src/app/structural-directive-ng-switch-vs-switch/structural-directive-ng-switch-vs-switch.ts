import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-structural-directive-ng-switch-vs-switch',
  imports: [CommonModule],
  templateUrl: './structural-directive-ng-switch-vs-switch.html',
  styleUrl: './structural-directive-ng-switch-vs-switch.scss'
})
export class StructuralDirectiveNgSwitchVsSwitch {
grade : number = 0;

set(x:number) {
  this.grade = x;
}
}
