import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth/auth.service';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-login',
  templateUrl: './inicio-sesion.component.html',
  styleUrls: ['./inicio-sesion.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule
  ]
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  errorMessage: string = '';
  isSubmitting: boolean = false;

  constructor(
    private fb: FormBuilder, 
    private authService: AuthService, 
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Si ya está autenticado, redirigir
    if (this.authService.isAuthenticated()) {
      const role = this.authService.getRole();
      if (role) {
        this.redirectUser(role);
      }
    }
  }

onSubmit(): void {
  if (this.loginForm.invalid) return;

  this.isSubmitting = true;
  this.errorMessage = '';

  const { email, password } = this.loginForm.value;

  this.authService.login(email, password).subscribe({
    next: (res) => {
      this.isSubmitting = false;

      // ⚠️ Redirigimos directamente usando la respuesta del login
      this.authService.redirectBasedOnRole(res.rol);
    },
    error: (err) => {
      this.isSubmitting = false;
      this.errorMessage = err.error?.mensaje || 'Credenciales inválidas';
    }
  });
}

  private redirectUser(role: string): void {
    switch (role) {
      case 'coordinador':
        this.router.navigate(['/dashboard/coordinador']);
        break;
      case 'rector':
        this.router.navigate(['/dashboard/rector']);
        break;
      case 'docente':
        this.router.navigate(['/dashboard/docente']);
        break;
      case 'estudiante':
        this.router.navigate(['/dashboard/estudiante']);
        break;
      case 'tecnico':
        this.router.navigate(['/dashboard/tecnico']);
        break;
      case 'psico':
        this.router.navigate(['/dashboard/psico']);
        break;
      default:
        this.router.navigate(['/dashboard']);
        break;
    }
  }
}
