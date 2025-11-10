import type Categoria from "./Categoria";
import type Usuario from "./Usuario";

export default interface Produto {
    id: number;
    nome_produto: string;
    preco: number;
    descricao: string;
    foto: string
    categoria: Categoria | null;
    usuario: Usuario | null;
}