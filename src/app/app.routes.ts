import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Home } from './components/home/home';
import { InventoryComponent } from './components/inventory/inventory';
import { CreateAccount } from './components/create-account/create-account';

import { authGuard } from './guard/auth-guard';//no es un componente es el guard para las rutas

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'createAccount', component: CreateAccount },
  {
    path: '',//este path funciona como seguro para que no puedan pasar sin tener un login activo
    canActivate: [authGuard],
    children: [
      { path: 'home', component: Home },
      { path: 'inventory', component: InventoryComponent}
    ]
  },
  { path: '**', redirectTo: 'login'}

];
