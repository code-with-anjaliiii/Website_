
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css'
})

export class UserDashboard implements OnInit {

  userName = '';
  userEmail = '';
  showProfile = false;

  constructor(private router: Router) { }

  ngOnInit(): void {

    const savedUser = localStorage.getItem('loggedInUser');

    if (savedUser) {
      const user = JSON.parse(savedUser);

      this.userName = user.name;
      this.userEmail = user.email;
    }
  }

  logout() {
    const isConfirm = confirm('Are you sure?')
    if (isConfirm) {
      localStorage.removeItem('loggedInUser');
      this.router.navigate(['/login']);
    }
  }
}
