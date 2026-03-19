import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { map, take } from 'rxjs/operators';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.user$.pipe(
    take(1),
    map(user => {
      if (user) return true;
      
      let lang = 'en';
      let parent = route.parent;
      while (parent) {
        if (parent.paramMap.has('lang')) {
          lang = parent.paramMap.get('lang')!;
          break;
        }
        parent = parent.parent;
      }
      return router.createUrlTree(['/', lang, 'profile']);
    })
  );
};
