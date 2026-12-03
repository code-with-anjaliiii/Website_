import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-enquiries',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './enquiries.html',
  styleUrl: './enquiries.css'
})
export class EnquiriesComponent implements OnInit {
  enquiries: any[] = [];
  ngOnInit(): void {
    this.loadEnquiries();
  }
  loadEnquiries(): void {
    this.enquiries = JSON.parse(localStorage.getItem('enquiries') || '[]');
  }
}