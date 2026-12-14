import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessionStore } from '../session-store';

@Component({
  selector: 'app-session-list',
  imports: [RouterLink],
  templateUrl: './session-list.html',
  styleUrl: './session-list.css',
})
export class SessionList {
  private sessionStore = inject(SessionStore);

  sessions = this.sessionStore.sessions;
}
