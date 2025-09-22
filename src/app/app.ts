import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { User } from './user/user';
import { DataBinding } from './data-binding/data-binding';
import { Directives } from './directives/directives';
import { StructuralDirectiveNgifVsIf } from './structural-directive-ngif-vs-if/structural-directive-ngif-vs-if';
import { StructuralDirectiveNgforVsFor } from './structural-directive-ngfor-vs-for/structural-directive-ngfor-vs-for';
import { StructuralDirectiveNgSwitchVsSwitch } from './structural-directive-ng-switch-vs-switch/structural-directive-ng-switch-vs-switch';
import { AttributeDirectives } from './attribute-directives/attribute-directives';
import { Signals } from './signals/signals';
import { LinkedSignal } from './linked-signal/linked-signal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, 
    RouterLink,
    RouterLinkActive,
    //User,
     //DataBinding, 
     //Directives, 
     //StructuralDirectiveNgifVsIf,
     //StructuralDirectiveNgforVsFor,
     //StructuralDirectiveNgSwitchVsSwitch,
     //AttributeDirectives,
     //Signals,
     //LinkedSignal
    ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('love_Angular');
}
