import { Injectable, OnInit } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';

@Injectable({
  providedIn: 'root'
})
export class Gps {
  latitud:number|undefined
  longitud:number|undefined
  constructor(){
  }

  public async getLocation(){
     const coordenadas=await Geolocation.getCurrentPosition()
     this.latitud=coordenadas.coords.latitude
     this.longitud=coordenadas.coords.longitude
  }
}
