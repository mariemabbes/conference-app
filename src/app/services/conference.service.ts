import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  private readonly _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Angular 21',
      date: new Date('2027-11-15'),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les Signals Angular.',
      date: new Date('2027-11-30'),
      place: 'Ariana',
      maxParticipants: 50,
      nbParticipants: 44,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Web',
      date: new Date('2027-11-20'),
      place: 'Sousse',
      maxParticipants: 40,
      nbParticipants: 40,
    },
  ]);

  readonly conferences = this._conferences.asReadonly();
  readonly search = signal('');

  readonly filteredConferences = computed(() =>
    this._conferences().filter(
      (c) =>
        new Date(c.date) > new Date() &&
        c.title.toLowerCase().includes(this.search().toLowerCase())
    )
  );

  remaining(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }

  getById(id: number): Conference | undefined {
    return this._conferences().find((c) => c.id === id);
  }

  incrementParticipants(conferenceId: number): boolean {
    const target = this.getById(conferenceId);
    if (!target || this.remaining(target) <= 0) {
      return false;
    }

    this._conferences.update((list) =>
      list.map((c) =>
        c.id === conferenceId ? { ...c, nbParticipants: c.nbParticipants + 1 } : c
      )
    );
    return true;
  }
}
