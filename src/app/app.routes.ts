import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: "cursos", loadComponent: () => import('./pages/cursos/cadastro/cadastro').then(x => x.CursoCadastroComponent) }
];
// https://api.franciscosensaulas.com/api/v1/escolas/cursos