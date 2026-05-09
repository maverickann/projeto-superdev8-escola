import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CursoEditarRequest } from '../../../models/curso.model';
import { CursoService } from '../../../services/curso.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-editar',
  imports: [FormsModule,RouterLink],
  templateUrl: './editar.html',
  styleUrls: ['./editar.css'],
})
export class CursoEditarComponent {

  id: number | undefined = undefined;

  form = signal<CursoEditarRequest>({
    nome: "",
    sigla: ""
  });

  constructor(
    private cursoService: CursoService,
    private activatedRoute: ActivatedRoute,
    private router :Router
  ) {
    // obter id da URL
    this.id = parseInt(
      this.activatedRoute.snapshot.paramMap.get('id')!
    );
  }

  ngOnInit(): void {
    this.carregarCurso();
  }

  private carregarCurso(): void {
    this.cursoService.obterPorId(this.id!).subscribe({
      next: (dado) => {
        this.form.update(formAtual => ({
          ...formAtual,
          nome: dado.nome,
          sigla: dado.sigla
        }));
      }
    });
  }
  editar(): void {
    this.cursoService.editar(this.id!, this.form()).subscribe({
      next: () => {
        alert("Curso editado com sucesso!");
        this.router.navigate(["/cursos"])
      }
    });
    error: () => {
      console.error("Erro ao editar curso");
      alert("Erro ao editar curso, tente novamente mais tarde.");
    }
  }
}