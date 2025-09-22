import { Routes } from '@angular/router';
import { userInfo } from 'os';
import { User } from './user/user';
import { Directives } from './directives/directives';
import { DataBinding } from './data-binding/data-binding';
import { Signals } from './signals/signals';
import { LinkedSignal } from './linked-signal/linked-signal';
import { StructuralDirectiveNgSwitchVsSwitch } from './structural-directive-ng-switch-vs-switch/structural-directive-ng-switch-vs-switch';
import { StructuralDirectiveNgifVsIf } from './structural-directive-ngif-vs-if/structural-directive-ngif-vs-if';
import { StructuralDirectiveNgforVsFor } from './structural-directive-ngfor-vs-for/structural-directive-ngfor-vs-for';
import { AttributeDirectives } from './attribute-directives/attribute-directives';
import { BuiltInPipes } from './built-in-pipes/built-in-pipes';
import { PageNotFound } from './page-not-found/page-not-found';
import { TemplateDrivenForm } from './template-driven-form/template-driven-form';
import { ReactiveForm } from './reactive-form/reactive-form';

export const routes: Routes = [
   
    //{path: "", component: User},//default route 1st way
    {path: "", redirectTo: "user", pathMatch: "full"}, //default route 2nd way and default route must be first object
    {path: "user", component: User},
    {path: "directives", component: Directives},
    {path: "data-binding", component: DataBinding},
    {path: "signals", component: Signals},
    {path: "linked-signal", component: LinkedSignal},
    {path: "structural-directive-ng-switch-vs-switch", component: StructuralDirectiveNgSwitchVsSwitch},
    {path: "structural-directive-ngif-vs-if", component: StructuralDirectiveNgifVsIf},
    {path: "structural-directive-ngfor-vs-for", component: StructuralDirectiveNgforVsFor},
    {path: "attribute-directives", component: AttributeDirectives},
    {path: "built-in-pipes", component: BuiltInPipes},
    {path: "tdf", component: TemplateDrivenForm},
    {path: "rf", component: ReactiveForm},
    {path: "**", component: PageNotFound} //wildcard route for 404 page and must be at last

];
