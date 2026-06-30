import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsEmail,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateTarefaDto {
  @IsString()
  @MaxLength(150)
  titulo!: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  status?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  prioridade?: string;

  @IsOptional()
  @IsDate()
  dataLimite?: Date;

  @IsOptional()
  @IsDate()
  concluidaEm?: Date;

  @IsNumber()
  listaId!: number;

  @IsOptional()
  @IsNumber()
  categoriaId?: number;
}
