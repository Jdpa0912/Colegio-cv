import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { UsuariosComponent } from '../../administracion/usuarios/usuarios.component';

@Component({
  selector: 'app-dashboard-admin',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, UsuariosComponent],
  templateUrl: './dashboard-admin.component.html',
  styleUrls: ['./dashboard-admin.component.scss']
})
export class DashboardAdminComponent {
  vistaActual: string | null = null;

  opciones = [
    {
      id: 'usuarios',
      titulo: 'Gestión de Usuarios',
      descripcion: 'Crea, edita y filtra usuarios del sistema.',
      icono: 'manage_accounts'
    }
  ];

  mostrarVista(vista: string) {
    this.vistaActual = this.vistaActual === vista ? null : vista;
  }
}