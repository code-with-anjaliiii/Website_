import { Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-angular',
  styleUrl: './angular.css',
  templateUrl: './angular.html',
})
export class Angular implements OnInit{
   getContent() {
  return this.content;
}
  imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd4wwGsbquh3erPEsZwD9I8CVuRfHzWjnTRohy2XAdyw&s=10"
  
  content: any = {
  heading: 'Angular Development',

  description: `Angular is a powerful web development framework developed by Google. It is used to build modern, dynamic, and responsive web applications. Angular uses TypeScript and provides features like reusable components, data binding, routing, and dependency injection to create scalable and user-friendly applications.`,

  features: [
    'Component-Based Architecture',
    'Two-Way Data Binding',
    'Dependency Injection',
    'Angular Routing',
    'Directives and Pipes',
    'Reusable Components',
    'TypeScript Support'
  ],

  services: [
    'Custom Angular Application Development',
    'Single Page Application Development',
    'Responsive Web Application Development',
    'Angular UI Development',
    'API Integration',
    'Application Maintenance and Support'
  ],

  whyChoose: `Angular provides a structured development environment that helps developers create scalable, maintainable, and high-performance web applications. Its reusable components and powerful tools make application development more efficient.`,

  conclusion: `Angular is an effective framework for developing modern web applications. It helps businesses build reliable, scalable, and user-friendly digital solutions.`
};
ngOnInit(): void {
  const savedContent = localStorage.getItem('angularContent');
  if (savedContent) {
    this.content = JSON.parse(savedContent);

    if (this.content.imgUrl) {
      this.imgUrl = this.content.imgUrl;
    }
  }
}
}

