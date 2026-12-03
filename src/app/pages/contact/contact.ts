
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {ReactiveFormsModule, FormGroup,FormControl,Validators} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, CommonModule],
  standalone: true,
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact implements OnInit {
companyDetails = {
  companyName: 'Space Softtech',
  email: 'spacesoftech@gmail.com',
  phone: '+91 756-817-2703',
  address: '49, F1, Near Ram Mandir, Lions Colony, Kundan Nagar, Jaipur, Rajasthan 302029, India'
};
  myForm = new FormGroup({
    name: new FormControl('',[
      Validators.required
    ]),

    phone: new FormControl('',[
       Validators.required
      ]),

    email: new FormControl('',[
      Validators.required,
      Validators.email
    ]),

    company: new FormControl('', [Validators.required]),

    budget: new FormControl('', [Validators.required]),

    interest: new FormControl('',[Validators.required]),

    message: new FormControl('', [Validators.required])
  });

  submitInfo: any = null;
  // Constructor
  constructor() {}

  //  lifecycle hook
  ngOnInit(): void {
  const company = localStorage.getItem('companySettings');

  if (company) {
    this.companyDetails = {
      ...this.companyDetails,
      ...JSON.parse(company)
    };
  }

  const savedData = localStorage.getItem('myForm');

  if (savedData) {
    this.submitInfo = JSON.parse(savedData);
  }
}
submitForm() {
  if (this.myForm.invalid) {
    alert('Please fill all fields!');
    return;
  }

  let data = JSON.parse(localStorage.getItem('enquiries') || '[]');
  data.push(this.myForm.value);


  localStorage.setItem('enquiries', JSON.stringify(data));
  alert('Enquiry submitted successfully!');
  this.myForm.reset();
}

}
