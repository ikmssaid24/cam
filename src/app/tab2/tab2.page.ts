import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonFabButton, IonIcon, IonFab, IonGrid, IonRow, IonCol, IonImg } from '@ionic/angular/standalone';
import { PhotoService } from '../services/photo';
import { addIcons } from 'ionicons';
import { camera } from 'ionicons/icons';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonFabButton, IonIcon, IonFab, CommonModule, IonicModule,FormsModule]
})
export class Tab2Page {
subirFoto() {
this.a+=this.input
}
input: string|undefined;
a="";

  constructor(public photoService: PhotoService) {
    addIcons({ camera });
  }
  
  addPhotoToGallery() {
    this.photoService.addNewToGallery();
  }
 

  async ngOnInit() {
    await this.photoService.loadSaved();
  }
}
