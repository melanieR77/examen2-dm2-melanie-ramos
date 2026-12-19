import { Component, inject } from '@angular/core';
import { IonApp, IonRouterOutlet, AlertController } from '@ionic/angular';
import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  private alertCtrl = inject(AlertController);

  constructor() {
    this.iniciarPush();
  }

  async iniciarPush() {
    if (!Capacitor.isNativePlatform()) return;

    await PushNotifications.addListener('registration', (token) => {
      console.log('FCM token:', token.value);
    });

    await PushNotifications.addListener('registrationError', (err) => {
      console.error('Error de registro push', err);
    });

    // Foreground: se muestra la notificación dentro de la app
    await PushNotifications.addListener('pushNotificationReceived', async (n) => {
      const alerta = await this.alertCtrl.create({
        header: n.title ?? 'Notificación',
        message: n.body ?? '',
        buttons: ['OK'],
      });
      await alerta.present();
    });

    // Background y terminated: al tocar la notificación
    await PushNotifications.addListener('pushNotificationActionPerformed', (accion) => {
      console.log('Notificación tocada:', accion.notification);
    });

    let permiso = await PushNotifications.checkPermissions();
    if (permiso.receive === 'prompt') {
      permiso = await PushNotifications.requestPermissions();
    }
    if (permiso.receive !== 'granted') return;

    await PushNotifications.register();
  }
}