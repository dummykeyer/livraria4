
export class UsuarioResponseDto {
  id: number;

  nome?: string;
  email?: string;
  senhaHash?: string;
  criadoEm?: Date;
}
