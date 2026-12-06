import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { Feedback } from './pages/feedback/feedback';

export const routes: Routes = [
  {
    path: 'dashboard',
    component: Dashboard,
  },
  {
    path: 'feedback',
    component: Feedback,
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
];