import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Session } from '../session';
import { SessionStore } from '../session-store';

@Component({
  selector: 'app-session-detail',
  imports: [RouterLink],
  templateUrl: './session-detail.html',
  styleUrl: './session-detail.css',
})
export class SessionDetail {
  private sessionStore = inject(SessionStore);

  // todo load this using the id from the route
  session = signal<Session | undefined>(undefined);
}
