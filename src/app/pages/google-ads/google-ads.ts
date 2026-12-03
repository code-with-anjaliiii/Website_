
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-google-ads',
  styleUrl: './google-ads.css',
  templateUrl: './google-ads.html',
})
export class GoogleAds implements OnInit{
   getContent() {
  return this.content;
}

  imgUrl = "https://media.istockphoto.com/id/2098359215/photo/digital-marketing-concept-businessman-using-laptop-with-ads-dashboard-digital-marketing.jpg?s=170667a&w=is&k=20&c=deIWeHfeUextMhK3LrVTiWkPLtosXIAavk8antpqO0A=";

  content: any = {
    heading: 'Google Ads',

    description: `Google Ads is an online advertising platform developed
    by Google that helps businesses promote their products
    and services through paid advertisements. It allows
    businesses to reach potential customers when they search
    for relevant products, services, or information on Google.

    Google Ads helps companies increase website traffic,
    generate leads, improve brand awareness, and reach
    their target audience through effective advertising campaigns.`,

    types: [
      'Search Ads: Text advertisements displayed on Google search results.',
      'Display Ads: Visual advertisements shown on websites and apps.',
      'Video Ads: Advertisements displayed on platforms like YouTube.',
      'Shopping Ads: Product advertisements that display images, prices, and product details.',
      'App Ads: Advertisements that help promote mobile applications.',
      'Performance Max Ads: Campaigns designed to reach customers across Google advertising channels.'
    ],

    services: [
      'Google Ads Campaign Setup',
      'Keyword Research',
      'Search Advertising',
      'Display Advertising',
      'YouTube Advertising',
      'Shopping Campaign Management',
      'Ad Copy Creation',
      'Campaign Monitoring and Optimization',
      'Performance Tracking and Reporting'
    ],

    benefits: [
      'Targeted Advertising: Helps reach specific audiences.',
      'Quick Visibility: Helps businesses appear in relevant paid search placements.',
      'Lead Generation: Helps attract potential customers.',
      'Budget Control: Allows advertisers to manage their advertising budgets.',
      'Measurable Results: Provides campaign performance data.',
      'Business Growth: Supports online promotion and customer acquisition.'
    ],

    conclusion: `Google Ads is an effective digital advertising platform
    that helps businesses reach their target audience and
    promote their products and services online. A well-planned
    advertising campaign can improve brand visibility,
    generate leads, increase website traffic, and support
    business growth.`
  };

 ngOnInit(): void {
  const savedContent = localStorage.getItem('googleAdsContent');

  if (savedContent) {
    this.content = JSON.parse(savedContent);

    if (this.content.imgUrl) {
      this.imgUrl = this.content.imgUrl;
    }
  }
}
}

 


