import { Routes } from '@angular/router';
import { AutoresListarComponent } from './autor/autores-listar/autores-listar.component';
import { AutorCrearComponent } from './autor/autor-crear/autor-crear.component';
import { AutorEditarComponent } from './autor/autor-editar/autor-editar.component';
import { EditorialesListarComponent } from './editorial/editoriales-listar/editoriales-listar.component';
import { EditorialCrearComponent } from './editorial/editorial-crear/editorial-crear.component';
import { EditorialEditarComponent } from './editorial/editorial-editar/editorial-editar.component';
import { GenerosListarComponent } from './genero/generos-listar/generos-listar.component';
import { GeneroCrearComponent } from './genero/genero-crear/genero-crear.component';
import { GeneroEditarComponent } from './genero/genero-editar/genero-editar.component';
import { LibrosListarComponent } from './libro/libros-listar/libros-listar.component';
import { LibroCrearComponent } from './libro/libro-crear/libro-crear.component';
import { LibroEditarComponent } from './libro/libro-editar/libro-editar.component';

export const routes: Routes = [
  {path: '', redirectTo: 'autor/listar', pathMatch: 'full',},
  {path: 'autor/listar',component: AutoresListarComponent,},
  {path: 'autor/crear', component: AutorCrearComponent,},
  {path: 'autor/editar/:codigo', component: AutorEditarComponent},

  { path: 'editorial/listar', component: EditorialesListarComponent },
  { path: 'editorial/crear', component: EditorialCrearComponent },
  { path: 'editorial/editar/:codigo', component: EditorialEditarComponent },

  { path: 'genero/listar', component: GenerosListarComponent },
  { path: 'genero/crear', component: GeneroCrearComponent },
  { path: 'genero/editar/:id', component: GeneroEditarComponent },

    { path: 'libro/listar', component: LibrosListarComponent },
  { path: 'libro/crear', component: LibroCrearComponent },
  { path: 'libro/editar/:codigo', component: LibroEditarComponent }
];
