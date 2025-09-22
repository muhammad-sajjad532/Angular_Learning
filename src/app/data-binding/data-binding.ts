import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.scss'
})
export class DataBinding {

  name : string = "Angular Journey";
  topic : string = "Data binding";
  image : string = "https://do6gp1uxl3luu.cloudfront.net/banner+and+logos/akshay-hp-pic.webp";
  random = "";

  onSave() {
    alert("Data saved successfully!");
  }

  onChange() {
    alert("country has changed!")
  }
}
