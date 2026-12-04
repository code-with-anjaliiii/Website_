
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../../auth-service';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './my-profile.html',
  styleUrl: './my-profile.css'
})

export class MyProfile implements OnInit {

  user: any = {};
  isEdit = false;

  constructor(private auth: AuthService) {}

  profileForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl(''),
    address: new FormControl('')
  });

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.user = JSON.parse(
      localStorage.getItem('loggedInUser') || '{}'
    );

    this.profileForm.patchValue({
      name: this.user.name,
      email: this.user.email,
      phone: this.user.phone || '',
      address: this.user.address || ''
    });
  }

  editProfile() {
    this.isEdit = true;
  }

  saveProfile() {

    if (this.profileForm.invalid) {
      alert('Please enter valid details');
      return;
    }

    const updatedData = {
      name: this.profileForm.value.name,
      phone: this.profileForm.value.phone,
      address: this.profileForm.value.address
    };

    const result = this.auth.updateProfile(updatedData);

    if (result) {
      this.loadProfile();
      this.isEdit = false;
      alert('Profile Updated Successfully!');
    }
  }

  cancelEdit() {
    this.loadProfile();
    this.isEdit = false;
  }
}
