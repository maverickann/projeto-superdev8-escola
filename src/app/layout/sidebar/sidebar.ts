import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  menuItems = [
    {
      label: 'Home',
      icon: '🏠',
      route: '/',
    },
    {
      label: 'Cursos',
      icon: '📚',
      route: '/cursos',
    },
    {
      label: 'Alunos',
      icon: '🎓',
      route: '/alunos',
    },
  ];
}