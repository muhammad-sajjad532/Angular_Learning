import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-structural-directive-ngfor-vs-for',
  imports: [],
  templateUrl: './structural-directive-ngfor-vs-for.html',
  styleUrl: './structural-directive-ngfor-vs-for.scss'
})
export class StructuralDirectiveNgforVsFor {
  employes : any[] = [
    {empName : "sajjad", empNo : "101", empEmail : "sajjad@gmail.com", empDept : "IT"},
    {empName : "naina", empNo : "102", empEmail : "naina@gmail.com", empDept : "HR"},
    {empName : "bob", empNo : "103", empEmail : "bob@gmail.com", empDept : "QA"},
  ]

  companyList : string[] = ["AKSA", "microAgility", "contourSoftware", "skySoftConnection", "Axabiz", "nain-tech", "TechCorp", "Global Solutions"];

}
