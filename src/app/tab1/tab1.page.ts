import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton, IonIcon } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { addIcons } from 'ionicons';
import { image, location } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton, IonIcon],
})
export class Tab1Page {
  foto: string | undefined;

  constructor() {
    addIcons({ image, location });
  }

  async obtenerImagen() {
    try {
      const photo = await Camera.getPhoto({
        quality: 90,
        resultType: CameraResultType.Uri,
        source: CameraSource.Prompt,
        promptLabelHeader: 'Imagen',
        promptLabelPhoto: 'Galería',
        promptLabelPicture: 'Cámara',
      });
      this.foto = photo.webPath;
    } catch {
      // El usuario canceló: no se muestra nada
    }
  }
}
