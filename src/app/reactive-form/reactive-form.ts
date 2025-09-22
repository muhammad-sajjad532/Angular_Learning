import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.scss'
})
export class ReactiveForm {
  reactiveForm : FormGroup;

  constructor(private fb : FormBuilder){
    this.reactiveForm = this.fb.group({
      firstname : [''],
      lastname : [''],
      email : [''],
      password : [''],
      isChecked : [''],
      address : this.fb.group({
        city : [''],
        street : [''],
        pincode : [''],
      }),
      skills : this.fb.array([])
    })
  }

  get skills() : FormArray{
    return this.reactiveForm.get("skills") as FormArray
  }

  newSkill() : FormGroup{
    return this.fb.group({
      skill : ""
    })
  }

  addSkill(){
    this.skills.push(this.newSkill());
  }

  deleteSkill(i:number){
    this.skills.removeAt(i);
  }

  onSubmit() {
    console.log(this.reactiveForm.value);
  }

  setAllValues(){
    this.reactiveForm.setValue({
      firstname: "Muhammad",
      lastname: "Sajjad",
      email: "muhammadsajjad.0532@gmail.com",
      password: 123,
      isChecked: true,
      address : {
        city : "Kohat",
        street : "Dhoda",
        pincode : 26000
      },
      skills: ["Angular"]
    })
  }

  resetForm(){
    this.reactiveForm.reset();
  }

  setPartialValues(){
    this.reactiveForm.patchValue({
      firstname : "Muhammad",
      lastname : "Sajjad",
      address : {
        city : "Kohat"
      }
    })
  }
}

