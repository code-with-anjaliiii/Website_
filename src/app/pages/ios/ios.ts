import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-ios',
  styleUrl: './ios.css',
  templateUrl: './ios.html',
})
export class Ios implements OnInit{
   getContent() {
  return this.content;
}
  imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9sLSxIe82YtSDDkGlo_GHp8hqgYkrdQwuduf7V0pHhw&s=10"
  imgUrl2 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyxo71sLZO-RG-uKuWjghCBYf5C1tZY_6nLKQzwpQkZA&s=10"
  
content: any = {
  heading: 'iOS Development',

  description: `iOS is a mobile operating system developed by Apple Inc. for its devices, especially the iPhone. It is known for its smooth performance, advanced security, attractive user interface, and excellent user experience.

iOS application development involves creating mobile applications using technologies such as Swift, SwiftUI, and UIKit. These applications help businesses connect with customers through modern and user-friendly solutions.`,

  features: [
    'User Interface: Provides a simple, attractive, and easy-to-use interface.',
    'High-Level Security: Offers security features to protect user data.',
    'Smooth Performance: Provides fast and reliable application performance.',
    'Face ID and Touch ID: Supports secure biometric authentication.',
    'Siri Assistant: Allows users to perform tasks using voice commands.',
    'App Store Support: Provides access to thousands of applications.',
    'Apple Ecosystem Integration: Synchronizes data across supported Apple devices.',
    'Regular Updates: Provides new features and security improvements.',
    'Privacy Protection: Gives users control over app permissions and personal information.',
    'Multitasking Support: Supports efficient task management.'
  ],

  services: [
    'Custom iOS App Development',
    'iPhone Application Development',
    'iPad Application Development',
    'UI/UX Design',
    'App Testing and Debugging',
    'App Maintenance and Support'
  ],

  benefits: [
    'High Security and Privacy',
    'Excellent User Experience',
    'Smooth Application Performance',
    'Strong Apple Ecosystem Integration',
    'Access to a Large App Store Audience'
  ],

  conclusion: `iOS development helps businesses create secure, reliable, and user-friendly mobile applications. It provides opportunities to improve customer engagement, strengthen brand presence, and grow business digitally.`
};
ngOnInit(): void {
  const savedContent = localStorage.getItem('iosContent');
  if (savedContent) {
    this.content = JSON.parse(savedContent);

    if (this.content.imgUrl) {
      this.imgUrl = this.content.imgUrl;
    }
  }
}
}
