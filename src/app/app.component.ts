import { NgFor } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = 'Employee-Form';

  @ViewChild('EmpForm') EmpForm !: NgForm
  fromD !: string;
  toD!: string;

  leaveTypeArr = [
  'Casual Leave',
  'Sick Leave',
  'Earned Leave',
  'Annual Leave',
  'Emergency Leave',
  'Work From Home'
];


  EmpFormSubmit(){
    if(this.EmpForm.invalid){
      this.EmpForm.form.markAllAsTouched()
      return
    }
    console.log(this.EmpForm)
    console.log(this.EmpForm.value)
    this.EmpForm.reset()
  }
}
