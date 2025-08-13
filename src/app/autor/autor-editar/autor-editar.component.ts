import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AutorService } from '../servicio/autor.service';
import { Autor } from '../autor.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MensajeService } from '../servicio/mensaje.service';

@Component({
  selector: 'app-autor-editar',
  templateUrl: './autor-editar.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]
})
export class AutorEditarComponent implements OnInit {
  autor: Autor = { codigoAutor: '', nombreAutor: '', nacionalidad: '' };
  mensaje: string = '';

  constructor(
    private route: ActivatedRoute,
    private autorService: AutorService,
    private router: Router,
    private mensajeService: MensajeService
  ) {}

  ngOnInit(): void {
    const codigo = this.route.snapshot.paramMap.get('codigo');
    if (codigo) {
      this.autorService.obtenerAutorPorCodigo(codigo).subscribe({
        next: (data) => this.autor = data,
        error: () => this.mensaje = 'No se pudo cargar el autor.'
      });
    }
  }

  actualizarAutor(): void {
    this.autorService.actualizarAutor(this.autor.codigoAutor, this.autor).subscribe({
      next: () => {
        this.mensajeService.setMensaje('Autor actualizado correctamente.'); // Guardar el mensaje
        setTimeout(() => this.router.navigate(['/autor/listar']), 1500);
      },
      error: () => this.mensaje = 'Error al actualizar el autor.'
    });
  }
}

