import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';
import { PushNotifications } from '@capacitor/push-notifications';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class Tab1Page implements OnInit {
  token = '';
  ultimaNotificacion = '';

  async ngOnInit() {
    PushNotifications.addListener('registration', (t) => {
      this.token = t.value;
      console.log('Token FCM:', t.value);
    });

    PushNotifications.addListener('registrationError', (e) => {
      console.error('Error de registro FCM:', e);
    });

    PushNotifications.addListener('pushNotificationReceived', (n) => {
      this.ultimaNotificacion = `${n.title}: ${n.body}`;
    });

    const permiso = await PushNotifications.requestPermissions();
    if (permiso.receive === 'granted') {
      await PushNotifications.register();
    }
  }
}
