
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})

export class Dashboard implements OnInit {

  userName = '';
  totalEnquiries = 0;
  enquiries: any[] = [];

  totalProjects = 0;
  projects: any[] = [];

  ngOnInit(): void {
    let user = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
    if (!user) {
      return;
    }

    this.userName = user.name || user.email;

    //For enquiries
    const allEnquiries = JSON.parse(localStorage.getItem('enquiries') || '[]');
    this.enquiries = allEnquiries.filter(
      (item: any) => item.email === user.email
    );

    //for projects
    const allProjects = JSON.parse(localStorage.getItem('projects') || '[]');
    this.projects = allProjects.filter((item: any) => item.email === user.email);

    this.totalProjects = this.projects.length;
    this.totalEnquiries = this.enquiries.length;

    // this.projects = this.projects.slice(-5).reverse();
    // this.enquiries = this.enquiries.slice(-5).reverse();
  }
}
