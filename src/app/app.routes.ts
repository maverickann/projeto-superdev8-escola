import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: "cursos/cadastrar", loadComponent: () => import('./pages/cursos/cadastro/cadastro').then(x => x.CursoCadastroComponent)
     },
     {path: "cursos",loadComponent:() => import('./pages/cursos/lista/lista').then(x=>x.CursoListaComponent)
      },
      {path: "cursos/editar/:id",loadComponent:() => import('./pages/cursos/editar/editar').then(x=>x.CursoEditarComponent)
     
    }
];
// https://api.franciscosensaulas.com/api/v1/escolas/cursos