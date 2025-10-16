import { TestBed } from '@angular/core/testing';
import { AuthGuard } from './auth.guard';
import { AuthService } from '../services/auth/auth.service';
import { Router, RouterStateSnapshot, ActivatedRouteSnapshot } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let router: Router;
  let route: ActivatedRouteSnapshot;
  let state: RouterStateSnapshot;

  beforeEach(() => {
    const authSpy = jasmine.createSpyObj('AuthService', ['isAuthenticated', 'getRole']);

    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [
        AuthGuard,
        { provide: AuthService, useValue: authSpy }
      ]
    });

    guard = TestBed.inject(AuthGuard);
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    router = TestBed.inject(Router);

    // mocks
    route = new ActivatedRouteSnapshot();
    state = { url: '/test-path' } as RouterStateSnapshot;
  });

  it('should create the guard', () => {
    expect(guard).toBeTruthy();
  });

  it('should allow access if authenticated and no roles required', () => {
    authServiceSpy.isAuthenticated.and.returnValue(true);
    authServiceSpy.getRole.and.returnValue('DOCENTE');
    route.data = {};

    const result = guard.canActivate(route, state);
    expect(result).toBeTrue();
  });

  it('should deny access and redirect if not authenticated', () => {
    spyOn(router, 'navigate');
    authServiceSpy.isAuthenticated.and.returnValue(false);
    route.data = {};

    const result = guard.canActivate(route, state);
    expect(result).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/login'], { queryParams: { returnUrl: '/test-path' } });
  });

  it('should deny access and redirect if role is not allowed', () => {
    spyOn(router, 'navigate');
    authServiceSpy.isAuthenticated.and.returnValue(true);
    authServiceSpy.getRole.and.returnValue('ESTUDIANTE');
    route.data = { roles: ['RECTOR', 'DOCENTE'] };

    const result = guard.canActivate(route, state);
    expect(result).toBeFalse();
    expect(router.navigate).toHaveBeenCalled(); // redirige según el rol
  });

  it('should allow access if role is allowed', () => {
    authServiceSpy.isAuthenticated.and.returnValue(true);
    authServiceSpy.getRole.and.returnValue('COORDINADOR');
    route.data = { roles: ['COORDINADOR', 'RECTOR'] };

    const result = guard.canActivate(route, state);
    expect(result).toBeTrue();
  });
});