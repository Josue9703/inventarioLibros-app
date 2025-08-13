import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EditorialService } from '../servicio/editorial.service';
import { Editorial } from '../editorial.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MensajeService } from '../servicio/mensaje.service';

@Component({
  selector: 'app-editorial-editar',
  templateUrl: './editorial-editar.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]
})
export class EditorialEditarComponent implements OnInit {
  editorial: Editorial = {
    codigoEditorial: '',
    nombreEditorial: '',
    contacto: '',
    telefono: ''
  };

  mensaje: string = '';

  constructor(
    private route: ActivatedRoute,
    private editorialService: EditorialService,
    private router: Router,
    private mensajeService: MensajeService
  ) {}

  ngOnInit(): void {
    const codigo = this.route.snapshot.paramMap.get('codigo');
    if (codigo) {
      this.editorialService.obtenerEditorialPorCodigo(codigo).subscribe({
        next: (data) => this.editorial = data,
        error: () => this.mensaje = 'No se pudo cargar la editorial.'
      });
    }
  }

  actualizarEditorial(): void {
    this.editorialService.actualizarEditorial(this.editorial.codigoEditorial, this.editorial).subscribe({
      next: () => {
        this.mensajeService.setMensaje('Editorial actualizada correctamente.');
        setTimeout(() => this.router.navigate(['/editorial/listar']), 1500);
      },
      error: () => this.mensaje = 'Error al actualizar la editorial.'
    });
  }
}
