import { Routes } from '@angular/router';
import { TabsPage } from './pages/tabs/tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'applications',
        loadComponent: () =>
          import('./pages/applications/applications.page').then(m => m.ApplicationsPage),
      },
      {
        path: 'new-application',
        loadComponent: () =>
          import('./pages/new-application/new-application.page').then(m => m.NewApplicationPage),
      },
      {
        path: '',
        redirectTo: 'applications',
        pathMatch: 'full',
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
