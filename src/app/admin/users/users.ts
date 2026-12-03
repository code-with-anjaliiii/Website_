import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class UserComponent implements OnInit {
  users: any[] = [];
  loggedInEmail: string = '';

  ngOnInit(): void {
    this.loadUsers();
    const currentUser = JSON.parse(localStorage.getItem('loggedInUser')|| '{}')
    this.loggedInEmail = currentUser.email || '';
  }

  loadUsers() {
    this.users = JSON.parse(localStorage.getItem('users') || '[]');
  }

  deleteUser(index: number) {
    const isDelete = confirm("Are you sure delete this user..?");
    if (isDelete) {
      this.users.splice(index, 1);
      localStorage.setItem('users', JSON.stringify(this.users));
    }
  }
}