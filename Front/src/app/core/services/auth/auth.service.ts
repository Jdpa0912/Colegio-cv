import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../../../environments/environment';
import { map } from 'rxjs/operators';

interface AuthResponse {
  token: string;
  id: number;
  rol: string;
  email: string;
  nombre?: string;
}

interface User {
  id: number;
  email: string;
  role: string;
  nombre?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private userSubject = new BehaviorSubject<User | null>(null);
  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    const user = this.getStoredUser();
    if (user) this.userSubject.next(user);
  }

  login(email: string, password: string): Observable<AuthResponse> {
  return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password }).pipe(
    map(res => {
      if (!res.rol) throw new Error('El rol no fue proporcionado por el servidor');
      this.storeUser(res);
      this.userSubject.next({
        id: res.id,
        email: res.email,
        role: res.rol, 
        nombre: res.nombre   
      });
      return res;
    })
  );
}


  logout(): void {
    if (this.isBrowser) {
      localStorage.clear();
    }
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return this.isBrowser ? localStorage.getItem('token') : null;
  }

  getRole(): string | null {
    return this.isBrowser ? localStorage.getItem('role') : null;
  }

  getUser(): Observable<User | null> {
    return this.userSubject.asObservable();
  }

  getCurrentUser(): { id: string, rol: string, email: string, nombre: string } | null {
  const user = localStorage.getItem('usuario');
  return user ? JSON.parse(user) : null;
}


private storeUser(data: AuthResponse): void {
  if (this.isBrowser) {
    localStorage.setItem('token', data.token);

    // Guarda valores individuales (si quieres seguir usándolos)
    localStorage.setItem('id', data.id.toString());
    localStorage.setItem('email', data.email);
    localStorage.setItem('role', data.rol);

    // ✅ Guarda el objeto completo de usuario
    const usuario = {
      id: data.id,
      rol: data.rol,
      email: data.email,
      nombre: data.nombre // si lo tienes
    };
    localStorage.setItem('usuario', JSON.stringify(usuario));
  }
}


  private getStoredUser(): User | null {
    const token = this.getToken();
    const role = this.getRole();
    const email = this.isBrowser ? localStorage.getItem('email') : null;
    const nombre = this.isBrowser ? localStorage.getItem('nombre') : null;
    const id = this.isBrowser ? localStorage.getItem('id') : null;

    if (token && role && email && id) {
      return { email, role, nombre: nombre || '', id: parseInt(id) };
    }
    return null;
  }

  redirectBasedOnRole(role: string): void {
    switch (role.toUpperCase()) {
      case 'RECTOR':
        this.router.navigate(['/dashboard/rector']);
        break;
      case 'TECNICO':
        this.router.navigate(['/dashboard/tecnico']);
        break;
      case 'COORDINADOR':
        this.router.navigate(['/dashboard/coordinador']);
        break;
      case 'PSICO':
        this.router.navigate(['/dashboard/psico']);
        break;
      case 'DOCENTE':
        this.router.navigate(['/dashboard/docente']);
        break;
      case 'ESTUDIANTE':
        this.router.navigate(['/dashboard/estudiante']);
        break;
      default:
        this.router.navigate(['/dashboard']);
        break;
    }
  }
}
