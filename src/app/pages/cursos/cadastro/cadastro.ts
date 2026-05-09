import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CursoCadastroRequest } from '../../../models/curso.model';
import { CursoService } from '../../../services/curso.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class CursoCadastroComponent {

  constructor(private cursoService: CursoService,private router:Router){}

  // representação dos campos da tela
  form: CursoCadastroRequest = {
    nome: "",
    sigla: ""
};

cadastrar(): void{
  this.cursoService.cadastrar(this.form).subscribe({
    next: (response) => {
      alert("Curso cadastrado com sucesso")
      this.router.navigate(["/cursos"])
    }
  })
}

}
