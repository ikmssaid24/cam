import { Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Filesystem } from '@capacitor/filesystem';

@Injectable({
  providedIn: 'root'
})

export class Api {
  
  constructor(private http: HttpClient){}
  url="https://apiostalaritza.lhusurbil.eus/";
   
  getPhotos() {
    return this.http.get<any>(this.url+"get/mohamed");
  }

  postPhotos(data:any){
    return this.http.post(this.url+"insert", data,)
  }

  deletePhotos(){
    return this.http.delete(this.url+"delete/102")
  }
}

  

