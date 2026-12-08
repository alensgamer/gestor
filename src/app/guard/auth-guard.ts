import { CanActivateFn, Router } from '@angular/router';//el can activate y router(no se bien para que son)
import { inject } from '@angular/core';//dependencia de injecciones que uso para todo lo que tenga que ver con apis
import { Auth } from '../services/auth';//mi servicio que acabo de crear

export const authGuard: CanActivateFn = () => {
  const authService = inject(Auth);//se que injecto algo pero no se que jajajja
  const router = inject(Router);// lo mismo

  if (authService.isAutenticaded()) return true;//si esta autenticado regresa true

  return router.createUrlTree(['/login'])//no se de esto jajaja
};
