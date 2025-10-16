import { Component, OnInit } from '@angular/core';
import { NotasService } from '../../../core/services/notas/notas.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gestion',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './gestion.component.html',
  styleUrls: ['./gestion.component.scss']
})
export class GestionComponent implements OnInit {
  docenteId: number = 1;
  asignaciones: any[] = [];
  asignacionSeleccionada: number | null = null;

  estudiantes: any[] = [];
  notas: any = {};

  // 🔹 Categorías de evaluación (para promedios)
  categorias: { nombre: string; peso: number }[] = [
    { nombre: 'Examen', peso: 40 },
    { nombre: 'Talleres', peso: 30 },
    { nombre: 'Participación', peso: 30 }
  ];
  constructor(private notasService: NotasService) { }

  ngOnInit(): void {
    this.notasService.listarPorAsignacion(this.docenteId).subscribe({
      next: (res) => {
        this.asignaciones = res;
      },
      error: (err) => console.error('ERROR al cargar asignaciones', err)
    });
  }

  cargarNotas() {
    if (!this.asignacionSeleccionada) return;

    this.notasService.listarPorAsignacion(this.asignacionSeleccionada).subscribe({
      next: (res: any) => {
        console.log('ESTUDIANTES RAW ➜', res);

        // ✅ si la respuesta es un array directo, úsalo
        this.estudiantes = Array.isArray(res) ? res : (res.estudiantes || []);
      },
      error: () => alert('❌ No se pudieron cargar los estudiantes/notas')
    });
  }

  guardarNota(estudianteId: number) {
    const valores = this.notas[estudianteId];
    const promedio = this.calcularPromedio(estudianteId);

    // Validamos cada valor
    for (let cat of this.categorias) {
      if (!this.validarNota(valores[cat.nombre])) {
        alert(`❌ La nota de ${cat.nombre} debe estar entre 0 y 5`);
        return;
      }
    }

    const nota = {
      estudianteId,
      asignacionId: this.asignacionSeleccionada,
      notas: valores,
      promedio
    };

    this.notasService.crear(nota).subscribe({
      next: () => alert(`Notas de ${estudianteId} guardadas ✅`),
      error: () => alert('Error al guardar ❌')
    });
  }

  actualizarNota(id: number, estudianteId: number) {
    const nota = { estudianteId, asignacionId: this.asignacionSeleccionada, nota: this.notas[estudianteId] };

    this.notasService.actualizar(id, nota).subscribe({
      next: () => alert(`Nota de ${estudianteId} actualizada ✅`),
      error: () => alert('Error al actualizar la nota ❌')
    });
  }

  validarNota(valor: number): boolean {
    return valor >= 0 && valor <= 5;
  }

  calcularPromedio(estudianteId: number): number {
    let total = 0;
    this.categorias.forEach(cat => {
      const valor = this.notas[estudianteId]?.[cat.nombre] || 0;
      total += (valor * cat.peso) / 100;
    });
    return parseFloat(total.toFixed(2));
  }

  getAsignacionLabel(a: any): string {
    if (!a) return '';
    return `Curso: ${a.salon}`;
  }
}