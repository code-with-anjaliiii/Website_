import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  imgUrl = "https://spacesoftech.com/assets/images/banner-users-image.png"
  imgUrl1 = "https://spacesoftech.com/assets/images/banner-right-img-1.png"
  imgUrl2 = "https://spacesoftech.com/assets/images/resources/home_aboutus.png"

  //section 3
  imgUrl3 = "https://spacesoftech.com/assets/images/development/webdevelopment-image.png"
  imgUrl4 = "https://spacesoftech.com/assets/images/development/soft-development.png.png"
  imgUrl5 = "https://spacesoftech.com/assets/images/development/App-development-image.jpg"
  imgUrl6 = "https://spacesoftech.com/assets/images/development/UI-UX-image.png"
  imgUrl7 = "https://spacesoftech.com/assets/images/development/graphicDesign-image.png"
  imgUrl8 = "https://spacesoftech.com/assets/images/development/digital%20marketing.png"

  //section4
  imgUrl9 = "https://spacesoftech.com/assets/images/development/tour_travel.jpg"
  imgUrl10 = "https://spacesoftech.com/assets/images/development/banking.jpg"
  imgUrl11 = "https://spacesoftech.com/assets/images/development/corporates.jpg"
}
