
export class TarefaResponseDto {
  id: number;

  titulo?: string;
  descricao?: string;
  status?: string;
  prioridade?: string;
  dataLimite?: Date;
  concluidaEm?: Date;
  criadoEm?: Date;
  atualizadoEm?: Date;
  listaId?: number;
  categoriaId?: number;
}
