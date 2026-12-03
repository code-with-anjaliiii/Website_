import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-flutter',
  styleUrl: './flutter.css',
  templateUrl: './flutter.html',
})
export class Flutter implements OnInit {
   getContent() {
  return this.content;
}
  imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlI-tvGOyDmjfFod5unqvmcGjRmpKxJMIqf-yiBErRtQ&s=10"
content: any = {
  heading: 'Flutter Development',

  description: `  Flutter is an open-source UI framework developed by Google.
                It is used to create beautiful, responsive, and high-performance
                mobile applications for Android and iOS using a single codebase.
                Flutter uses the Dart programming language and helps developers
                build applications efficiently for multiple platforms.`,

  features: [
      'Cross-Platform Development',
           ' Hot Reload',
            'Fast Performance',
           ' Attractive UI Design',
            'Open-Source Framework',
           ' Reusable Widgets',
           ' Single Codebase',
            'Customizable UI Components'
  ],

  benefits: [
     'Reduces Development Cost',
            'Easy to Learn and Use',
            'Supports Multiple Platforms',
            'Provides Smooth Performance',
            'Easy Application Maintenance',
            'Faster Development Process'
  ],

  conclusion: `Flutter is a powerful framework that helps businesses
                develop modern, fast, and user-friendly applications
                for multiple platforms. Its single codebase and
                customizable widgets make application development
                more efficient and cost-effective.`
};
ngOnInit(): void {
  const savedContent = localStorage.getItem('flutterContent');
  if (savedContent) {
    this.content = JSON.parse(savedContent);

    if (this.content.imgUrl) {
      this.imgUrl = this.content.imgUrl;
    }
  }
}
}
