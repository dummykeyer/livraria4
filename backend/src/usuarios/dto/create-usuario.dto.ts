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

export class CreateUsuarioDto {
  @IsString()
  @MaxLength(100)
  nome!: string;

  @IsString()
  @MaxLength(150)
  email!: string;

  @IsString()
  @MaxLength(255)
  senhaHash!: string;
}
