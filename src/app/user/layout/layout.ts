
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive,
  Router
} from '@angular/router';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})

export class Layout {

  userName = 'User';

  constructor(private router: Router) {

    const user = JSON.parse(
      localStorage.getItem('loggedInUser') || 'null'
    );

    if (user) {
      this.userName = user.name || user.email || 'User';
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
