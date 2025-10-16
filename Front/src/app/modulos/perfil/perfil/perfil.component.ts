import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PerfilService } from '../../../core/services/perfil/perfil.service';
import { MatCardModule } from '@angular/material/card';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth/auth.service';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { DialogoExitoComponent } from '../../../shared/dialogs/dialogo-exito/dialogo-exito.component';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatCardModule, MatIconModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatButtonModule],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.scss']
})
export class PerfilComponent implements OnInit {
  perfil: any = null;
  perfilForm!: FormGroup;
  usuarioId!: number;
  mostrarFormulario: boolean = false;

  constructor(
  private fb: FormBuilder,
  private perfilService: PerfilService,
  private authService: AuthService,
  private dialog: MatDialog
) {}


ngOnInit(): void {
  const user = this.authService.getCurrentUser();
  if (user) {
    this.usuarioId = +user.id;
    this.perfilForm = this.fb.group({
    direccion: [''],
    telefono: [''],
    info_medica: [''],
    contacto_emergencia: [''],
    padre_nombre_completo: [''],
    padre_correo: [''],
    primer_nombre: [''],
    segundo_nombre: [''],
    primer_apellido: [''],
    segundo_apellido: ['']
  });


    this.perfilService.obtener(this.usuarioId).subscribe((datos: any) => {
  if (datos) {
    this.perfil = datos;
    this.perfilForm.patchValue(datos);
  } else {
    this.perfil = null; 
    this.mostrarFormulario = true; 
  }
});

  }
}

activarFormulario(): void {
    this.mostrarFormulario = true;
  }

guardar(): void {
  if (this.perfil) {
    this.perfilService.actualizar(this.usuarioId, this.perfilForm.value).subscribe(() => {
      this.abrirDialogo('✅ Perfil actualizado con éxito');
      this.mostrarFormulario = false;
      this.cargarPerfil();
    });
  } else {
    const nuevoPerfil = { usuario_id: this.usuarioId, ...this.perfilForm.value };
    this.perfilService.crear(nuevoPerfil).subscribe(() => {
      this.abrirDialogo('📝 Perfil creado correctamente');
      this.mostrarFormulario = false;
      this.cargarPerfil();
    });
  }
}

abrirDialogo(mensaje: string): void {
  this.dialog.open(DialogoExitoComponent, {
    data: { mensaje },
    width: '350px'
  });
}

cargarPerfil(): void {
  this.perfilService.obtener(this.usuarioId).subscribe((datos: any) => {
    this.perfil = datos;
  });
}


}


