import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { Login } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { MachinesComponent } from './pages/machines/machines';
import { MachineDetailsComponent } from './pages/machine-details/machine-details';
import { guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Public routes
  {
    path: '',
    component: HomeComponent,
    title: 'AgriRental - Home'
  },
  {
    path: 'login',
    component: Login,
    canActivate: [guestGuard],
    title: 'AgriRental - Login'
  },
  {
    path: 'register',
    component: RegisterComponent,
    canActivate: [guestGuard],
    title: 'AgriRental - Register'
  },
  {
    path: 'machines',
    component: MachinesComponent,
    title: 'AgriRental - Browse Machines'
  },
  {
    path: 'machines/:id',
    component: MachineDetailsComponent,
    title: 'AgriRental - Machine Details'
  },
  // Catch all - redirect to home
  {
    path: '**',
    redirectTo: ''
  }
];
