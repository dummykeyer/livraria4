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
import { CategoriaService } from './categorias.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { CategoriaResponseDto } from './dto/categoria-response.dto';

@ApiTags('Categoria')
@Controller('categorias')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  @ApiOperation({ summary: 'List all Categoria records' })
  @Get()
  findAll(): Promise<CategoriaResponseDto[]> {
    return this.categoriaService.findAll();
  }

  @ApiOperation({ summary: 'Get a Categoria by id' })
  @Get(':id')
  findById(@Param('id') id: number): Promise<CategoriaResponseDto> {
    return this.categoriaService.findById(id);
  }

  @ApiOperation({ summary: 'Create a new Categoria' })
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateCategoriaDto): Promise<CategoriaResponseDto> {
    return this.categoriaService.create(dto);
  }

  @ApiOperation({ summary: 'Update an existing Categoria' })
  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() dto: UpdateCategoriaDto,
  ): Promise<CategoriaResponseDto> {
    return this.categoriaService.update(id, dto);
  }

  @ApiOperation({ summary: 'Delete a Categoria by id' })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id') id: number): Promise<void> {
    return this.categoriaService.delete(id);
  }
}
