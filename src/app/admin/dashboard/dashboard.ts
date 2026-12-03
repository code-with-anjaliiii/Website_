
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  totalUsers = 0;
  totalServices = 0;
  totalProjects = 0;
  totalEnquiries = 0;

  users: any[] = [];

  adminName = 'Admin';
  adminPhoto = '';

  ngOnInit(): void {
    this.loadCounts();

    // Logged-in User Data
    const user = JSON.parse(
      localStorage.getItem('loggedInUser') || '{}'
    );

    // Current User Email
    const email = (user.email || '').toLowerCase();

    // Account-wise Admin Settings Key
    const adminKey = 'adminSettings_' + email;

    // Admin Profile Load
    const admin = JSON.parse(
      localStorage.getItem(adminKey) || '{}'
    );

    this.adminName = admin.name || user.name || 'Admin';
    this.adminPhoto = admin.photo || '';
  }

  loadCounts(): void{

    this.users = JSON.parse(localStorage.getItem('users') || '[]');

    const services = JSON.parse(localStorage.getItem('services') || '[]');
    const projects = JSON.parse(localStorage.getItem('projects') || '[]');
    const enquiries = JSON.parse(localStorage.getItem('enquiries') || '[]');

    this.totalUsers = this.users.length;
    this.totalServices = services.length;
    this.totalProjects = projects.length;
    this.totalEnquiries = enquiries.length;
  }
}
