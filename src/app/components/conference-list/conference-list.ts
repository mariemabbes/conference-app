import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceDetails } from '../../conference-details/conference-details';
import { ConferenceService } from '../../services/conference.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, UpperCasePipe, DatePipe, ConferenceDetails, RouterOutlet],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);

  readonly search = this.conferenceService.search;
  readonly filtered = this.conferenceService.filteredConferences;
  readonly selectedId = signal<number | null>(null);

  readonly selectedConference = computed(
    () => this.conferenceService.conferences().find((c) => c.id === this.selectedId()) ?? null
  );

  remaining(c: Conference): number {
    return this.conferenceService.remaining(c);
  }

  isBooked(conferenceId: number): boolean {
    return this.bookingService.isBooked(conferenceId);
  }

  register(c: Conference) {
    if (this.bookingService.book(c)) {
      this.router.navigate(['/inscription', c.id]);
    }
  }

  getconf(conf: Conference) {
    this.selectedId.set(conf.id);
  }

  participate(conf: Conference) {
    this.register(conf);
    this.selectedId.set(null);
  }
}
