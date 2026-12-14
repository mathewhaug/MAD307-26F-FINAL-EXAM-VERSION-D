import { Injectable, signal } from '@angular/core';
import { Session } from './session';

@Injectable({
  providedIn: 'root',
})
export class SessionStore {
  // mock data
  readonly sessions = signal<Session[]>([
    {
      id: 1,
      title: 'Opening Keynote: Building for the Next Decade',
      track: 'Keynote',
      room: 'Main Hall',
      startTime: '2027-04-15T09:00:00',
      durationMinutes: 60,
      speakers: ['Dana Whitfield'],
      level: 'All',
      seatsLeft: 120,
      description: 'A look at where web and mobile development are heading and what that means for new developers.',
    },
    {
      id: 2,
      title: 'Signals in Practice',
      track: 'Web',
      room: 'Room 201',
      startTime: '2027-04-15T10:30:00',
      durationMinutes: 45,
      speakers: ['Priya Raman'],
      level: 'Intermediate',
      seatsLeft: 18,
      description: 'How to structure real applications around signals, computed values, and effects.',
    },
    {
      id: 3,
      title: 'Designing Accessible Forms',
      track: 'Design',
      room: 'Room 105',
      startTime: '2027-04-15T10:30:00',
      durationMinutes: 90,
      speakers: ['Marcus Chen', 'Leah Okafor'],
      level: 'Beginner',
      seatsLeft: 0,
      description: 'A hands-on workshop on labels, errors, and keyboard support for forms that everyone can use.',
    },
  ]);

  // find one session by id
  getSession(id: number): Session | undefined {
    return this.sessions().find(x => x.id === id);
  }
}
