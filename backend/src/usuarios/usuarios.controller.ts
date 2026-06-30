import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { UsuarioService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { UsuarioResponseDto } from './dto/usuario-response.dto';

@ApiTags('Usuario')
@Controller('usuarios')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @ApiOperation({ summary: 'List all Usuario records' })
  @Get()
  findAll(): Promise<UsuarioResponseDto[]> {
    return this.usuarioService.findAll();
  }

  @ApiOperation({ summary: 'Get a Usuario by id' })
  @Get(':id')
  findById(@Param('id') id: number): Promise<UsuarioResponseDto> {
    return this.usuarioService.findById(id);
  }

  @ApiOperation({ summary: 'Create a new Usuario' })
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateUsuarioDto): Promise<UsuarioResponseDto> {
    return this.usuarioService.create(dto);
  }

  @ApiOperation({ summary: 'Update an existing Usuario' })
  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() dto: UpdateUsuarioDto,
  ): Promise<UsuarioResponseDto> {
    return this.usuarioService.update(id, dto);
  }

  @ApiOperation({ summary: 'Delete a Usuario by id' })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id') id: number): Promise<void> {
    return this.usuarioService.delete(id);
  }
}
