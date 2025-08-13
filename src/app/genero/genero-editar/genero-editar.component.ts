import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { GeneroService } from '../servicio/genero.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MensajeService } from '../servicio/mensaje.service';
import { Genero } from '../genero.model';

@Component({
  selector: 'app-genero-editar',
  templateUrl: './genero-editar.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]
})
export class GeneroEditarComponent implements OnInit {
  genero: Genero = {
    idGenero: 0,
    nombreGenero: '',
    descripcion: ''
  };

  mensaje: string = '';

  constructor(
    private route: ActivatedRoute,
    private generoService: GeneroService,
    private router: Router,
    private mensajeService: MensajeService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.generoService.obtenerGeneroPorId(+id).subscribe({
        next: (data) => this.genero = data,
        error: () => this.mensaje = 'No se pudo cargar el género.'
      });
    }
  }

  actualizarGenero(): void {
    this.generoService.actualizarGenero(this.genero.idGenero, this.genero).subscribe({
      next: () => {
        this.mensajeService.setMensaje('Género actualizado correctamente.');
        setTimeout(() => this.router.navigate(['/genero/listar']), 1500);
      },
      error: () => this.mensaje = 'Error al actualizar el género.'
    });
  }
}
