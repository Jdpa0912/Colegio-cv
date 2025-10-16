import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // Verificar si está autenticado
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    // Verificar roles si están definidos en la ruta
    const userRole = this.authService.getRole();
    const allowedRoles = route.data['roles'] as string[];
    
    if (allowedRoles && allowedRoles.length > 0) {
      if (!userRole || !allowedRoles.includes(userRole.toUpperCase())) {
        // Redirigir a la página principal según el rol
        this.redirectBasedOnRole();
        return false;
      }
    }

    return true;
  }

  private redirectBasedOnRole(): void {
  const role = this.authService.getRole();
  
  if (!role) {
    this.router.navigate(['/login']);
    return;
  }

  switch (role.toUpperCase()) {
    case 'RECTOR':
    case 'TECNICO':
      this.router.navigate(['/administracion']);
      break;
    case 'COORDINADOR':
      this.router.navigate(['/asistencias']);
      break;
    case 'DOCENTE':
      this.router.navigate(['/notas']);
      break;
    case 'ESTUDIANTE':
      this.router.navigate(['/estudiantes']);
      break;
    case 'PSICO': // 👈 nuevo caso agregado
      this.router.navigate(['/dashboard/psico']);
      break;
    default:
      this.router.navigate(['/dashboard']);
      break;
  }
}
}