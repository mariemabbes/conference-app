import { Component, inject, signal } from '@angular/core';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-profile-user',
  imports: [],
  templateUrl: './profile-user.html',
  styleUrl: './profile-user.css',
})
export class ProfileUser {
  private readonly bookingService = inject(BookingService);

  user = signal({ name: 'mariem', email: 'mariem@esprit.tn' });
  readonly bookedConferences = this.bookingService.bookedConferences;
  readonly bookedCount = this.bookingService.bookedCount;
}
