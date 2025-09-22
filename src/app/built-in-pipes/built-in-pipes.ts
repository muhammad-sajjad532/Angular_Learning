import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { of } from 'rxjs';
import { CustomPipe } from '../custom-pipe';
import { PurePipe } from '../pure-pipe';
import { ImpurePipe } from '../impure-pipe';

@Component({
  selector: 'app-built-in-pipes',
  imports: [CommonModule, CustomPipe, PurePipe, ImpurePipe],
  templateUrl: './built-in-pipes.html',
  styleUrl: './built-in-pipes.scss'
})
export class BuiltInPipes {

mobileNumber : any = null;

angularPipes : string = "use pipes to format data in Angular templates";
personData = {
  name: "Sajjad",
  age: 22,
  city: "Kohat"
}

currentDate: Date = new Date();

items = of(["apple", "banana", "mango", "orange"]);

}
