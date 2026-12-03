
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-social-media',
  styleUrl: './social-media.css',
  templateUrl: './social-media.html',
})
export class SocialMedia implements OnInit {

   getContent() {
  return this.content;
}
  imgUrl = "https://upload.wikimedia.org/wikipedia/commons/a/a3/Social_media_platter.svg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original";

  content: any = {

    heading: 'Social Media Marketing (SMM)',

    description: `Social Media Marketing is a digital marketing strategy that helps businesses promote their products and services through social media platforms such as Instagram, Facebook, LinkedIn, YouTube, and X.

It helps businesses connect with their target audience, increase brand awareness, attract potential customers, and build a strong online presence.`,

    types: [
      'Social Networking Sites: Facebook, LinkedIn.',
      'Photo and Video Sharing: Instagram, Snapchat.',
      'Video Sharing Platforms: YouTube, TikTok.',
      'Messaging Applications: WhatsApp, Telegram.',
      'Microblogging Platforms: X (Twitter).'
    ],

    services: [
      'Social Media Account Management',
      'Content Creation and Designing',
      'Social Media Advertising',
      'Instagram and Facebook Marketing',
      'Brand Promotion',
      'Audience Engagement',
      'Social Media Performance Analysis',
      'Marketing Campaign Management'
    ],

    importance: [
      'Brand Awareness: Helps businesses increase their brand visibility.',
      'Customer Engagement: Builds relationships with potential customers.',
      'Business Promotion: Helps promote products and services online.',
      'Website Traffic: Drives visitors to business websites.',
      'Lead Generation: Helps businesses connect with interested customers.',
      'Business Growth: Supports online marketing and business development.'
    ],

    advantages: [
      'Global Audience Reach',
      'Cost-Effective Promotion',
      'Better Customer Interaction',
      'Increased Brand Recognition',
      'Measurable Marketing Results'
    ],

    conclusion: `Social Media Marketing plays an important role in modern digital marketing. It helps businesses increase brand awareness, connect with their target audience, promote products and services, and generate potential leads. A well-planned social media strategy supports long-term business growth.`
  };

ngOnInit(): void {
  const savedContent = localStorage.getItem('socialMediaContent');
  if (savedContent) {
    this.content = JSON.parse(savedContent);

    if (this.content.imgUrl) {
      this.imgUrl = this.content.imgUrl;
    }
  }
}
}
