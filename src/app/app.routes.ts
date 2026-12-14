import { Routes } from '@angular/router';
import { SessionList } from './session-list/session-list';
import { SessionDetail } from './session-detail/session-detail';
import { RegistrationForm } from './registration-form/registration-form';

export const routes: Routes = [
  { path: '', component: SessionList },
  { path: 'sessions/:id', component: SessionDetail },
  { path: 'register', component: RegistrationForm },
  { path: '**', redirectTo: '' },
];
