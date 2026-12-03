import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class SettingsComponent implements OnInit {

  adminName = 'Admin';
  activeTab = 'company';
  currentUserEmail = '';

  // Company Form
 companyForm = new FormGroup({
  companyName: new FormControl('',Validators.required),
  email: new FormControl('',[Validators.required, Validators.email]),
  phone: new FormControl('',[Validators.required, Validators.pattern('^{6-9}{0-9}{9}$')]),
  address: new FormControl('',Validators.required)
 })

  // Admin Form
  adminForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    phone: new FormControl(''),
    photo: new FormControl('')
  })
  ngOnInit(): void {
    // Login user ka data
   const user = JSON.parse(localStorage.getItem('loggedInUser') || '{}')
    this.currentUserEmail = user.email || '';

    // Company data load
    const company = JSON.parse(localStorage.getItem('companySettings') || '{}')
   if(company){
    this.companyForm.patchValue((company));
   }

    // Admin data load
    const admin = localStorage.getItem('adminSettings_' + this.currentUserEmail.toLowerCase());

    if (admin) {
      this.adminForm.patchValue(JSON.parse(admin));
    } else {
      this.adminForm.patchValue({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || ''
      });
    }

    this.adminName = this.adminForm.value.name || 'Admin';
  }

  // Tab Change
  changeTab(tab: string): void {
    this.activeTab = tab;
  }

  // Save Company
  saveCompany(): void {
    if (this.companyForm.invalid) {
      alert('Please fill all required fields correctly!');
      return;
    }
    localStorage.setItem('companySettings', JSON.stringify(this.companyForm.value));
    alert('Company Profile Saved Successfully!');
  }

  // Save Admin
  saveAdmin(): void {
  // Check form validation
  if (this.adminForm.invalid) {
    alert('Please fill all fields!');
    return;
  }

  // Login check
  if (!this.currentUserEmail) {
    alert('Please login first!');
    return;
  }

  // Admin data save
  const data = this.adminForm.value;

  localStorage.setItem(
    'adminSettings_' + this.currentUserEmail.toLowerCase(),
    JSON.stringify(data)
  );

  // Update admin name
  this.adminName = data.name || 'Admin';

  alert('Admin Profile Saved Successfully!');
}

  // Profile Image
  onImageChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    //file open and input.files(choose file)
    if (input.files && input.files[0]) {
      const file = input.files[0];

      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image!');
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        alert('Image size must be less than 2 MB!');
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        this.adminForm.patchValue({
          photo: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  }
}
