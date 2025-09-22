import { Component, computed, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-linked-signal',
  imports: [],
  templateUrl: './linked-signal.html',
  styleUrl: './linked-signal.scss'
})
export class LinkedSignal {
  quantitySignal = signal(1);
  price = 10;
 // total = computed(()=>{
  //  return this.quantitySignal() * this.price;
  //})


  //first implementation variant of linkedsignal
  //total = linkedSignal(()=>{
   // return this.quantitySignal() * this.price;
  //})

  //second implementation variant of linkedsignal
  total = linkedSignal( {
    source : this.quantitySignal,
    computation : () => this.quantitySignal() * this.price
  })

  calculate() {
    this.quantitySignal.set(5);
  }

}
