import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [RouterLink],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy{
constructor(private router: Router){
  console.log("Constructor Called");
}  

//use for component input property
ngOnChanges(changes: SimpleChanges): void {
  console.log("1. ngOnChanges Called");
}

//use for API call
ngOnInit(): void {
  console.log("2. ngOnInit Called");
}

//use for every change detection
ngDoCheck(): void {
  console.log("3. ngDoCheck called")
}

//use for ng-content
ngAfterContentInit(): void {
  console.log("4. ngAfterContentInit called");
}

ngAfterContentChecked(): void {
  console.log("5. ngAfterContentChecked called");
}

//use for view Child
ngAfterViewInit(): void {
  console.log("6. ngAfterViewInit called");
}

ngAfterViewChecked(): void {
  console.log("7. ngAfterViewChecked called");
}

ngOnDestroy(): void {
  console.log("8. ngOnDestroy called");
}
loginData(){
//user verification logic
//this.router.navigateByUrl("structural-directive-ngfor-vs-for")
this.router.navigate(["structural-directive-ngfor-vs-for"]); //navigate to a specific route
}
}
