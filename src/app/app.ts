import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  constructor(public router: Router) { }
  imgUrl: string = "https://spacesoftech.com/assets/images/logo.png";

  services: any[] = [];

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices(): void {
    this.services = JSON.parse(localStorage.getItem('services') || '[]'
    );
    console.log(this.services);
  }
  isAdminRoute(): boolean {
    return this.router.url.includes('/admin') || this.router.url.includes('/login') || this.router.url.includes('/signup') || this.router.url.includes('/forgot-password')
  }
  isUserRoute(): boolean {
    return this.router.url.startsWith('/user');
  }
}
