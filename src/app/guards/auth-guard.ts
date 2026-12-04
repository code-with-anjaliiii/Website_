import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);

  const user = localStorage.getItem('loggedInUser');

  if (user) {
    return true;
  }
  //createUrl kis route pr redirect krna h
  return router.createUrlTree(['/home']);
};