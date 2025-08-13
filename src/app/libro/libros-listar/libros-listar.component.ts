import { Component, OnInit } from '@angular/core';
import { Libro } from '../libro.model';
import { LibroService } from '../servicio/libro.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MensajeService } from '../servicio/mensaje.service';

@Component({
  selector: 'app-libros-listar',
  templateUrl: './libros-listar.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class LibrosListarComponent implements OnInit {
  libros: Libro[] = [];
  mensaje: string = '';
  tipoMensaje: 'success' | 'danger' | 'info' = 'info';

  constructor(
    private libroService: LibroService,
    private mensajeService: MensajeService
  ) {}

  ngOnInit(): void {
    this.cargarLibros();

    this.mensaje = this.mensajeService.getMensaje();
    if (this.mensaje) {
      this.tipoMensaje = 'success';
      setTimeout(() => this.mensaje = '', 3000);
    }
    this.mensajeService.clearMensaje();
  }

  cargarLibros(): void {
    this.libroService.obtenerLibros().subscribe({
      next: (data) => this.libros = data,
      error: () => {
        this.mensaje = 'Error al obtener los libros';
        this.tipoMensaje = 'danger';
        setTimeout(() => this.mensaje = '', 3000);
      }
    });
  }

  eliminarLibro(codigo: string): void {
    if (confirm('¿Estás seguro de eliminar este libro?')) {
      this.libroService.eliminarLibro(codigo).subscribe({
        next: (mensaje: string) => {
          this.mensaje = mensaje || 'Libro eliminado correctamente.';
          this.tipoMensaje = 'success';
          this.cargarLibros();
          setTimeout(() => this.mensaje = '', 3000);
        },
        error: (err) => {
          if (err.status === 409) {
            this.mensaje = typeof err.error === 'string'
              ? err.error
              : 'No se puede eliminar el libro porque está relacionado.';
          } else {
            this.mensaje = 'Error al eliminar el libro.';
          }
          this.tipoMensaje = 'danger';
          setTimeout(() => this.mensaje = '', 3000);
        }
      });
    }
  }

  cerrarMensaje(): void {
    this.mensaje = '';
  }
}
