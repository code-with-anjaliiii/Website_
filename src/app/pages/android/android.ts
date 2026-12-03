import { Component, OnInit } from '@angular/core';
 import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-android',
  styleUrl: './android.css',
  templateUrl: './android.html',
})
export class Android implements OnInit {
   getContent() {
  return this.content;
}

  imgUrl = "https://staticg.sportskeeda.com/editor/2023/04/ffd31-16826145012525-1920.jpg"
  
  content: any = {
  heading: 'Android Development',

  description: `  Android is an open-source mobile operating system developed
                by Google. Android development is the process of creating
                mobile applications for smartphones, tablets, and other
                smart devices. It helps businesses connect with customers
                through user-friendly and feature-rich mobile applications.
                Android apps can be developed using technologies such as
                Kotlin and Java.`,

  features: [
      'Open-Source Platform',
               ' Multitasking Support',
                'User-Friendly Interface',
                'Customizable Home Screen',
                'Google Play Store Support',
                'Notifications Management',
                'Multiple Language Support',
               ' Security and Privacy Features',
                'Wi-Fi and Bluetooth Connectivity',
                'Application Development Support'
  ],

  services: [
   'Custom Android App Development',
            'Android UI/UX Design',
            'Mobile Application Development',
           ' API Integration',
            'App Testing and Debugging',
            'App Maintenance and Support'
  ],

  Benifits: [
    'Wide Range of Applications',
    'Flexible and Customizable',
    'Supports Multiple Devices',
    'Large Developer Community',
    'Wider Customer Reach'
  ],

  conclusion: ` Android development helps businesses create powerful
                and user-friendly mobile applications. It provides
                opportunities to reach a wider audience, improve
                customer engagement, and grow their digital presence..`
};
ngOnInit(): void {
  const savedContent = localStorage.getItem('androidContent');
  if (savedContent) {
    this.content = JSON.parse(savedContent);

    if (this.content.imgUrl) {
      this.imgUrl = this.content.imgUrl;
    }
  }
}
}




