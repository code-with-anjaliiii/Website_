
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-web-development',
  styleUrl: './web-development.css',
  templateUrl: './web-development.html',
})
export class WebDevelopment implements OnInit {

   getContent() {
  return this.content;
}
  content: any = {
    heading: 'Web Development',

    description: 'Web development is the process of creating, designing, building and maintaining websites and web applications. It helps businesses establish their online presence, connect with customers and grow their business digitally.',

    services: [
      'Website Design',
      'Frontend Development',
      'Backend Development',
      'Responsive Web Design',
      'E-commerce Development',
      'Custom Web Development',
      'Website Maintenance'
    ],

    benefits: [
      'Online Presence: Helps businesses reach customers online.',
      'Better User Experience: Provides easy navigation and attractive designs.',
      'Business Growth: Helps attract potential customers.',
      'Mobile Friendly: Makes websites accessible on different devices.'
    ],

    conclusion: 'Web development plays an important role in building a strong online presence. A well-designed and developed website helps businesses improve customer engagement, build credibility and achieve their business goals.'
  };

  imgUrl = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085';
  ngOnInit(): void {
  const savedContent = localStorage.getItem('webDevelopmentContent');

  if (savedContent) {
    this.content = JSON.parse(savedContent);

    if (this.content.imgUrl) {
      this.imgUrl = this.content.imgUrl;
    }
  }
}
}
