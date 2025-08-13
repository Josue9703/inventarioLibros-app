import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Editorial } from '../editorial.model';
import { EditorialService } from '../servicio/editorial.service';
import { MensajeService } from '../servicio/mensaje.service';

@Component({
  selector: 'app-editorial-crear',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './editorial-crear.component.html',
})
export class EditorialCrearComponent {
  editorial: Editorial = {
    codigoEditorial: '',
    nombreEditorial: '',
    contacto: '',
    telefono: '',
  };

  mensaje: string = '';

  constructor(
    private editorialService: EditorialService,
    private router: Router,
    private mensajeService: MensajeService
  ) {}

  guardarEditorial(): void {
    this.editorialService.crearEditorial(this.editorial).subscribe({
      next: (response) => {
        this.mensajeService.setMensaje('Editorial guardada correctamente.');
        this.router.navigate(['/editorial/listar']);
      },
      error: (error) => {
        console.error('Error al guardar editorial:', error);
        if (error.status === 409) {
          this.mensaje = error.error;
        } else {
          this.mensaje = 'Error al guardar la editorial.';
        }
      }
    });
  }
}
