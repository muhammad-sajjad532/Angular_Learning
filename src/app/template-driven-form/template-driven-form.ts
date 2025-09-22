import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../user';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-template-driven-form',
  imports: [FormsModule],
  templateUrl: './template-driven-form.html',
  styleUrl: './template-driven-form.scss'
})
export class TemplateDrivenForm implements OnInit{
userObject : User = {}; 

onSubmit(userForm: NgForm){
  console.log(userForm.value);
}

ngOnInit(): void {
  //this.userObject = {
   // firstName : "Muhammad",
   // lastName : "Sajjad",
   // email : "muhammadsajjad.0532@gmail.com",
    //pass : 1234567,
    //isCheck : false,
  //}
}

setValues(userForm:NgForm){
  let obj = {
    firstName : "Muhammad",
    lastName : "Sajjad",
    email : "muhammadsajjad.0532@gmail.com",
    pass : 1234567,
    isCheck : true,
  }
  userForm.setValue(obj);
}

setPatch(userForm : NgForm){
  let obj = {
    firstName : "Muhammad",
    lastName : "Sajjad",
    email : "muhammadsajjad.0532@gmail.com",
  }
  userForm.control.patchValue(obj);
}

resetForm(userForm : NgForm){
  //userForm.reset();
  userForm.resetForm();
}
}
