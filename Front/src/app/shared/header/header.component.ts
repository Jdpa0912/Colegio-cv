import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../core/services/auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatTooltipModule,
    MatButtonModule,
  ]
})

export class HeaderComponent implements OnInit {
  email: string | null = null;
  role: string | null = null;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.role = this.authService.getRole();

    this.authService.getUser().subscribe(user => {
      this.email = user?.email ?? null;
      this.role = user?.role.toUpperCase() ?? null;
    });
  }

  logout(): void {
    this.authService.logout();
  }

  getRoleIcon(role: string | null): string {
    switch (role?.toUpperCase()) {
      case 'RECTOR': return 'verified_user';
      case 'TECNICO': return 'build';
      case 'COORDINADOR': return 'supervisor_account';
      case 'DOCENTE': return 'menu_book';
      case 'ESTUDIANTE': return 'school';
      case 'PSICO': return 'psychology';
      default: return 'account_circle';
    }
  }

  goToDashboard(): void {
    const role = this.role?.toUpperCase();
    if (!role) return;

    switch (role) {
      case 'RECTOR':
        this.router.navigate(['/dashboard/rector']);
        break;
      case 'TECNICO':
        this.router.navigate(['/dashboard/tecnico']);
        break;
      case 'COORDINADOR':
        this.router.navigate(['/dashboard/coordinador']);
        break;
      case 'DOCENTE':
        this.router.navigate(['/dashboard/docente']);
        break;
      case 'ESTUDIANTE':
        this.router.navigate(['/dashboard/estudiante']);
        break;
      case 'PSICO':
        this.router.navigate(['/dashboard/psico']);
        break;
      default:
        this.router.navigate(['/dashboard']);
    }
  }

}
