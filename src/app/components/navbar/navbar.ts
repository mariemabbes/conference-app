import { Component, inject, signal } from '@angular/core';
import { BookingService } from '../../services/booking.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly bookingService = inject(BookingService);
  readonly bookedCount = this.bookingService.bookedCount;

  links = signal([
    { name: 'Profil', path: '/profile' },
    { name: 'Conférences', path: '/conference-list' },
    { name: 'Amis', path: '/friends-list' },
    { name: 'Notifications', path: '/notifications' },
  ]);
}
