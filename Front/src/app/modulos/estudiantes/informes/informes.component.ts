import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { NotasService } from '../../../core/services/notas/notas.service';
import { AuthService } from '../../../core/services/auth/auth.service';

@Component({
  selector: 'app-informes',
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatTableModule,
    MatFormFieldModule,
    MatSelectModule,
    FormsModule
  ],
  templateUrl: './informes.component.html',
  styleUrl: './informes.component.scss'
})
export class InformesComponent implements OnInit {
  notas: any[] = [];
  notasFiltradas: any[] = [];

  periodos: string[] = [];
  materias: string[] = [];

  filtroPeriodo: string = '';
  filtroMateria: string = '';

  columnas: string[] = ['materia', 'tipo', 'valor', 'periodo'];

  constructor(
    private notasService: NotasService,
    private authService: AuthService
  ) {}


ngOnInit(): void {
  this.authService.getUser().subscribe(user => {
  if (user?.id) {
    this.notasService.listarPorEstudiante(user.id).subscribe((res: any[]) => {
      this.notas = res;
      this.notasFiltradas = res;
      this.periodos = [...new Set(res.map(n => n.periodo))];
      this.materias = [...new Set(res.map(n => n.materia))];
    });
  }
});
}

filtrarNotas(): void {
  this.notasFiltradas = this.notas.filter(nota => {
    const coincidePeriodo = this.filtroPeriodo ? nota.periodo === this.filtroPeriodo : true;
    const coincideMateria = this.filtroMateria ? nota.materia === this.filtroMateria : true;
    return coincidePeriodo && coincideMateria;
  });
}


limpiarFiltros(): void {
  this.filtroPeriodo = '';
  this.filtroMateria = '';
  this.notasFiltradas = [...this.notas];
}
}
