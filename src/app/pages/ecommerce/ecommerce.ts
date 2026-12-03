import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-ecommerce',
  styleUrl: './ecommerce.css',
  templateUrl: './ecommerce.html',
})
export class Ecommerce implements OnInit {
   getContent() {
  return this.content;
}
  imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ifqkvOO0j6_Qq3hbcfsoIaBfxGwem6rwIYKocOkiKQ&s=10"
   content: any = {
  heading: 'E-Commerce Website Development',
  
  description: `  E-Commerce is an online platform that allows businesses
                to buy and sell products and services over the internet.
                It provides customers with a simple, secure, and convenient
                shopping experience. E-commerce websites help businesses
                reach more customers and grow their online sales.`,

                
  features: [
   'User Registration and Login',
                'Product Listing',
                'Product Categories',
                'Product Search and Filter',
                'Add to Cart',
                'Wishlist',
                'Secure Online Payment',
                'Order Management',
                'Product Reviews and Ratings',
                'Responsive Design',
  ],

  services: [
    'Custom E-Commerce Website Development',
                'Online Store Design',
               ' Shopping Cart Integration',
                'Payment Gateway Integration',
                'Product Management System',
                'Website Maintenance and Support'
  ],
   Benifits: [
     'Easy Online Shopping',
            '24/7 Availability',
            'Time-Saving Experience',
            'Multiple Payment Options',
            'Easy Product Comparison',
            'Wider Customer Reach'
  ],
   conclusion: `
                E-Commerce website development helps businesses
                establish their online stores and reach customers
                worldwide. A well-designed e-commerce website
                provides a smooth shopping experience, improves
                customer satisfaction, and supports business growth.`
}
ngOnInit(): void {
  const savedContent = localStorage.getItem('ecommerceContent');
  if (savedContent) {
    this.content = JSON.parse(savedContent);

    if (this.content.imgUrl) {
      this.imgUrl = this.content.imgUrl;
    }
  }
}
};



