import { Injectable, computed, inject, signal } from '@angular/core';
import { Conference } from '../models/conference';
import { ConferenceService } from './conference.service';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);
  private readonly _bookedIds = signal<number[]>([]);

  readonly bookedIds = this._bookedIds.asReadonly();

  readonly bookedConferences = computed<Conference[]>(() =>
    this.conferenceService
      .conferences()
      .filter((c) => this._bookedIds().includes(c.id))
  );

  readonly bookedCount = computed(() => this._bookedIds().length);

  isBooked(conferenceId: number): boolean {
    return this._bookedIds().includes(conferenceId);
  }

  book(conference: Conference): boolean {
    if (this.isBooked(conference.id)) {
      return false;
    }

    const updated = this.conferenceService.incrementParticipants(conference.id);
    if (!updated) {
      return false;
    }

    this._bookedIds.update((ids) => [...ids, conference.id]);
    return true;
  }
}
