import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { Angular } from '../../pages/angular/angular';
import { WebDevelopment } from '../../pages/web-development/web-development';
import { Ios } from '../../pages/ios/ios';
import { Flutter } from '../../pages/flutter/flutter';
import { GoogleAds } from '../../pages/google-ads/google-ads';
import { SocialMedia } from '../../pages/social-media/social-media';
import { Seo } from '../../pages/seo/seo';
import { Android } from '../../pages/android/android';
import { Ecommerce } from '../../pages/ecommerce/ecommerce';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})

export class ServicesComponent implements OnInit {
  services: any[] = [];
  selectedContent: any = null;
  selectedKey = '';
  selectedTitle = '';

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices(): void {
    const saved = localStorage.getItem('services');
    if (saved) {
      this.services = JSON.parse(saved);
    } else {
      this.services = [
        {
          id: 1,
          name: 'Web Development',
          subServices: [
            { id: 1, name: 'Website Development', link: '/web-development' },
            { id: 2, name: 'Angular', link: '/angular' },
            { id: 3, name: 'E-commerce', link: '/ecommerce' }
          ]
        },
        {
          id: 2,
          name: 'App Development',
          subServices: [
            { id: 4, name: 'Android App', link: '/android' },
            { id: 5, name: 'iOS App', link: '/ios' },
            { id: 6, name: 'Flutter', link: '/flutter' }
          ]
        },
        {
          id: 3,
          name: 'Software Solutions',
          subServices: [
            { id: 7, name: 'SEO', link: '/seo' },
            { id: 8, name: 'Social Media', link: '/social-media' },
            { id: 9, name: 'Google Ads', link: '/google-ads' }
          ]
        }
      ];

      this.saveServices();
    }
  }

  saveServices(): void {
    localStorage.setItem('services', JSON.stringify(this.services));
  }

  //add service
  addService(): void {
    const name = prompt('Enter Service Name');
    if (name) {
      this.services.push({
        id: Date.now(),
        name,
        subServices: []
      });
      this.saveServices();
    }
  }

  //addSub service
  addSubService(service: any): void {
    const name = prompt('Enter Sub Service Name');

    if (name) {
      const link = prompt('Enter Page Link');
      service.subServices.push({
        id: Date.now(),
        name,
        link: link || '#'
      });

      this.saveServices();
    }
  }

  //editService
  editService(service: any): void {
    const name = prompt('Enter New Service Name', service.name);

    if (name) {
      service.name = name;
      this.saveServices();
    }
  }

  //delete Service
  deleteService(index: number): void {
    if (confirm('Delete this service?')) {
      this.services.splice(index, 1);
      this.saveServices();
    }
  }

  // edit subServices
  editSubService(service: any, sub: any): void {
    const name = prompt('Enter New Topic Name', sub.name);
    if (name) {
      sub.name = name;
      this.saveServices();
    }
  }

  //deleteSub Service
  deleteSubService(service: any, index: number): void {
    if (confirm('Delete this topic?')) {
      service.subServices.splice(index, 1);
      this.saveServices();
    }
  }

  //get content key
  getContentKey(link: string): string {
    //localstorage wali keys
    const keys: any = {
      '/web-development': 'webDevelopmentContent',
      '/angular': 'angularContent',
      '/ecommerce': 'ecommerceContent',
      '/android': 'androidContent',
      '/ios': 'iosContent',
      '/flutter': 'flutterContent',
      '/seo': 'seoContent',
      '/social-media': 'socialMediaContent',
      '/google-ads': 'googleAdsContent'
    };

    return keys[link] || '';
  }

  //data form me lana
  openContentEditor(sub: any): void {
    this.selectedKey = this.getContentKey(sub.link);
    this.selectedTitle = sub.name;
    const saved = localStorage.getItem(this.selectedKey);

    if (saved) {
      this.selectedContent = JSON.parse(saved);
    } else {

      switch (sub.link) {
        case '/angular':
          this.selectedContent = new Angular().getContent();
          break;

        case '/web-development':
          this.selectedContent = new WebDevelopment().getContent();
          break;

        case '/ios':
          this.selectedContent = new Ios().getContent();
          break;

        case '/flutter':
          this.selectedContent = new Flutter().getContent();
          break;

        case '/google-ads':
          this.selectedContent = new GoogleAds().getContent();
          break;

        case '/seo':
          this.selectedContent = new Seo().getContent();
          break;

        case '/social-media':
          this.selectedContent = new SocialMedia().getContent();
          break;

        case '/ecommerce':
          this.selectedContent = new Ecommerce().getContent();
          break;

        case '/android':
          this.selectedContent = new Android().getContent();
          break;

        default:
          alert('Page content not found!');
          return;
      }
    }

    // this.selectedContent = { ...this.selectedContent };

    this.selectedContent.services = this.selectedContent.services || [];
    this.selectedContent.features = this.selectedContent.features || [];
    this.selectedContent.benefits = this.selectedContent.benefits || [];
    this.selectedContent.types = this.selectedContent.types || [];
  }


  //content me new add krna
  addPoint(type: string): void {
    const value = prompt('Enter Content');
    if (value) {
      this.selectedContent[type].push(value);
    }
  }

  //content me edit krna
  editPoint(type: string, index: number): void {
    const value = prompt('Edit Content', this.selectedContent[type][index]);

    if (value !== null && value.trim()) {
      this.selectedContent[type][index] = value;
    }
  }

//content me delete krna
  deletePoint(type: string, index: number): void {
    if (confirm('Delete this content?')) {
      this.selectedContent[type].splice(index, 1);
    }
  }


  //change content ko save krna
  savePageContent(): void {
    localStorage.setItem( this.selectedKey, JSON.stringify(this.selectedContent));
    alert('Content Saved Successfully!');
  }


  //change form ko close krna
  closeEditor(): void {
    this.selectedContent = null;
    this.selectedKey = '';
    this.selectedTitle = '';
  }
}
