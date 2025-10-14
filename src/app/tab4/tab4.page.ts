import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Api } from '../services/api';
import { PhotoService } from '../services/photo';
import { Gps } from '../services/gps';

@Component({
  selector: 'app-tab4',
  templateUrl: 'tab4.page.html',
  styleUrls: ['tab4.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, CommonModule, IonicModule, FormsModule],
})
export class Tab4Page implements OnInit {
  constructor(public api: Api, public photoservice: PhotoService, public gps:Gps) { }
  fotos: any = undefined
  ngOnInit(): void {
    this.gps.getLocation()
    this.fotos = this.api.getPhotos().subscribe({
      next: (fotos) => {
        this.body = fotos
      }
    })
    this.api.postPhotos(this.i).subscribe({
  next: (respuesta) => {
    console.log("exito",respuesta) // Aquí asignas o tratas los datos recibidos
  }
});
this.api.deletePhotos().subscribe({
  next: (respuesta) => {
    console.log("exito",respuesta) // Aquí asignas o tratas los datos recibidos
  }
});
  }
  i = {
    izena: "mohamed",
    photo_base64: this.photoservice.photos[0].webviewPath,
    photo_name: "Una foto mas",
    photo_geo: ""+this.gps.latitud+" "+this.gps.longitud
  }
  body = [{
    id: Number,
    izena: String,
    photo_base64: String,
    photo_name: String,
    photo_geo: String
  }]

}
