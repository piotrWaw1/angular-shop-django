import { Routes } from '@angular/router';
import { Register } from './views/register/register';
import { Login } from './views/login/login';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
    title: 'login',
  },
  {
    path: 'register',
    component: Register,
    title: 'register',
  }
];
