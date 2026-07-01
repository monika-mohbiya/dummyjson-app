import { Component, computed, inject, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { getMessaging, getToken, Messaging, onMessage } from 'firebase/messaging';
import { initializeApp } from 'firebase/app';

const environment = {
  production: false,
  firebase: {
    apiKey: "AIzaSyAR-GtS70uqHsWufXJb_jTzUohK7zeFiEM",
    authDomain: "hide-project-3622d.firebaseapp.com",
    projectId: "hide-project-3622d",
    storageBucket: "hide-project-3622d.firebasestorage.app",
    messagingSenderId: "191697751390",
    appId: "1:191697751390:web:71147043cd4e7249b393cf",
    measurementId: "G-FNSLW9CB50",
  }
};
import { DasCardComponent } from './das-card/das-card.component';

@Component({
  selector: 'app-shoping',
  imports: [DasCardComponent],
  templateUrl: './shoping.component.html',
  styleUrl: './shoping.component.scss'
})
export class ShopingComponent {


}
