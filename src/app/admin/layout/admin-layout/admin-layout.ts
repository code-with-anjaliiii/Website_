import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css'
})
export class AdminLayoutComponent {
  adminName = 'Admin';

  constructor(private router: Router) {
    const user = JSON.parse(localStorage.getItem('loggedInUser') || '{}');
    this.adminName = user.name || 'Admin';
  }

  logout() {
    const isConfirm = confirm("Are you sure?");

    if (isConfirm) {
      localStorage.removeItem('loggedInUser');

      this.router.navigate(['/home'], {
        replaceUrl: true
      });
    }
  }
}
