import { Component, OnInit, signal } from '@angular/core';
import { CursoResponse } from '../../../models/curso.model';
import { CursoService } from '../../../services/curso.service';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-lista',
  templateUrl: './lista.html',
  imports: [RouterLink],
  styleUrls: ['./lista.css'],
})
export class CursoListaComponent implements OnInit {

  cursos = signal<CursoResponse[]>([]);

  constructor(private cursoService: CursoService) { }

  ngOnInit(): void {
    this.carregarCursos();
  }

  private carregarCursos(): void {
    this.cursoService.listar().subscribe({
      next: (dados) => this.cursos.set(dados)
    });
  }
  apagar(id:number){
    this.cursoService.apagar(id).subscribe({
      next:()=> this.carregarCursos()
    })
  }
}