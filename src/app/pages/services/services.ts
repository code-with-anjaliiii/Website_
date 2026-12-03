import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormControl, FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-services',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {

}