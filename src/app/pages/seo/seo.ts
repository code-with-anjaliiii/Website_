import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  imports: [CommonModule],
  selector: 'app-seo',
  styleUrl: './seo.css',
  templateUrl: './seo.html',
})
export class Seo {
   getContent() {
  return this.content;
}
  imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU_mZ73BGfMxztgUjBd84I5r0C6cIzJgUcr04YMLhTvQ&s=10"
  imgUrl2 = "https://www.acte.in/wp-content/uploads/2025/08/1721708981270-Photoroom-1024x576.png"
  imgUrl3 = "https://www.bay20.com/wp-content/uploads/2020/11/Why-SEO-is-important-for-small-business-.png"
  
content: any = {
  heading: 'SEO (Search Engine Optimization)',

  description: `SEO stands for Search Engine Optimization. It is a digital marketing technique used to improve the visibility and ranking of a website on search engines like Google and Bing. The main purpose of SEO is to attract more visitors through organic (unpaid) search results.

SEO helps businesses improve their online presence, reach their target audience, and attract potential customers. A well-optimized website has a better chance of appearing in relevant search results.`,

  types: [
    'On-Page SEO: It focuses on optimizing website content, titles, headings, keywords, images, and internal links.',
    'Off-Page SEO: It includes activities performed outside the website, such as link building, guest posting, and brand promotion to improve website authority and reputation.',
    'Technical SEO: It focuses on website speed, mobile-friendliness, indexing, crawling, and website security.'
  ],

  services: [
    'Keyword Research',
    'On-Page SEO Optimization',
    'Off-Page SEO',
    'Technical SEO',
    'Website Content Optimization',
    'Link Building',
    'SEO Performance Analysis'
  ],

  importance: [
    'Increases Website Traffic: Helps attract more visitors through organic search results.',
    'Improves Online Visibility: Makes a website easier to find on search engines.',
    'Builds Trust and Credibility: Helps businesses establish their online reputation.',
    'Cost-Effective Marketing: Helps generate long-term organic traffic.',
    'Better User Experience: Improves website structure, navigation, and loading speed.',
    'Business Growth: Helps businesses reach potential customers.'
  ],

  conclusion: `SEO is an important part of digital marketing. It helps businesses improve search engine visibility, attract organic traffic, build brand awareness, and reach the right audience. A proper SEO strategy supports long-term online growth and business success.`
};

ngOnInit(): void {
  const savedContent = localStorage.getItem('seoContent');
  if (savedContent) {
    this.content = JSON.parse(savedContent);

    if (this.content.imgUrl) {
      this.imgUrl = this.content.imgUrl;
    }
  }
}
}
