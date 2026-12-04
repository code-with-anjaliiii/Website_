import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, CommonModule],
  selector: 'app-my-enquiries',
  styleUrl: './my-enquiries.css',
  templateUrl: './my-enquiries.html',
})
export class MyEnquiries implements OnInit {

  enquiries: any[] = [];

  myForm = new FormGroup({
    name: new FormControl('', [
      Validators.required
    ]),

    phone: new FormControl('', [
      Validators.required
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    company: new FormControl('', [Validators.required]),

    budget: new FormControl('', [Validators.required]),

    interest: new FormControl('', [Validators.required]),

    message: new FormControl('', [Validators.required])
  });

  ngOnInit(): void {
    let user = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
    this.myForm.patchValue({
      name: user?.name,
      email: user?.email
    });
  }

  submitEnquiry() {
    if (this.myForm.invalid) {
      alert('Please fill all fields');
      return;
    }

    let data = JSON.parse(localStorage.getItem('enquiries') || '[]');
    data.push(this.myForm.value);
    localStorage.setItem('enquiries', JSON.stringify(data));

    alert('Enquiry submitted successfully!');

    this.myForm.reset();
  }
}
