import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Api } from '../services/api';

@Component({
  selector: 'app-tab4',
  templateUrl: 'tab4.page.html',
  styleUrls: ['tab4.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, CommonModule, IonicModule, FormsModule],
})
export class Tab4Page  {
  constructor(public api : Api) {}
  body = [{
    id:Number,
    izena:String,
    photo_base64:String,
    photo_name:String,
    photo_geo:String    
  }]
  fotos=this.api.getPhotos().subscribe({
  next: (fotos) => {
    console.log('Fotos recibidas:', this.fotos);
    this.body=fotos
  }
})
}
