import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly _conferences = signal<Conference[]>([
    { id: 1, title: 'Angular 21 Conference', description: 'Angular 21', date: new Date('2027-11-15'),
      place: 'Tunis', maxParticipants: 100, nbParticipants: 75 },
    { id: 2, title: 'Signals Workshop', description: 'Signals', date: new Date('2027-11-30'),
      place: 'Ariana', maxParticipants: 50, nbParticipants: 44 },
    { id: 3, title: 'Web Conference', description: 'Web', date: new Date('2027-11-20'),
      place: 'Sousse', maxParticipants: 40, nbParticipants: 40 },
  ]);

  // lecture seule vers l'extérieur : seul le service peut modifier
  readonly conferences = this._conferences.asReadonly();

  readonly upcoming = computed(() =>
    this._conferences().filter(c => new Date(c.date) > new Date())
  );

  remaining(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  incrementParticipants(id: number): void {
    this._conferences.update(list =>
      list.map(c => c.id === id ? { ...c, nbParticipants: c.nbParticipants + 1 } : c)
    );
  }
}