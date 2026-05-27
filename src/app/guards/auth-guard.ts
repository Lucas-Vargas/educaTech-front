import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
 const admin = prompt('Você é administrador? (Simulação de login)');
  if (admin === '123') {
     return true;
  }else{
    alert('Acesso negado!');
    router.navigate(['/home']);
    return false;
  }
};
