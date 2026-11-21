import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Navbar } from './components/navbar/navbar';
import { FriendsList } from './components/friends-list/friends-list';
import { ProfileUser } from './components/profile-user/profile-user';
import { NotificationList } from './components/notification-list/notification-list';
import { ConferenceList } from './components/conference-list/conference-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Navbar, FriendsList, ProfileUser, NotificationList, ConferenceList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('conference-app');
}
