import { Routes } from '@angular/router';
import { adminGuard } from './auth/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'upload',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./upload/file-upload/file-upload.component').then(m => m.FileUploadComponent),
  },
  {
    path: 'balances',
    loadComponent: () =>
      import('./balance/view/view.component').then(m => m.ViewComponent),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
