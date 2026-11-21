import { Component , signal} from '@angular/core';

@Component({
  selector: 'app-notification-list',
  imports: [],
  templateUrl: './notification-list.html',
  styleUrl: './notification-list.css',
})
export class NotificationList {
  notifications = signal([
    { message: 'Une nouvelle conférence est disponible.' },
    { message: 'Sami vous a envoyé une invitation.' },
    { message: 'Vous avez un nouveau message.' }
  ]);
  show = signal(false);
  btnTxt = 'Afficher les notifications';
  showNotifications() {
    this.show.set(!this.show());
    this.btnTxt = this.show() ? 'Masquer les notifications' : 'Afficher les notifications';
  }
}
