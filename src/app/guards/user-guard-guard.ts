
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const userGuardGuard: CanActivateFn = () => {

  const router = inject(Router);

  const user = JSON.parse(
    localStorage.getItem('loggedInUser') || 'null'
  );

  if (user && user.role === 'user') {
    return true;
  }

  if (user && user.role === 'admin') {
    return router.createUrlTree(['/admin/dashboard']);
  }

  return router.createUrlTree(['/login']);
};
