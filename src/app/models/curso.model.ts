export interface CursoCadastroRequest {
    nome: string;
    sigla: string;
}
//interface que contém os campos que o back-end retornara
export interface CursoResponse{
    id:number;
    nome:string;
    sigla:string;
}
//interface que contem os campos que enviaremos ao back-end ao editar
export interface CursoEditarRequest{
    nome:string;
    sigla:string;
}