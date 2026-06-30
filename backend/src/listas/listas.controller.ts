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
import { ListaService } from './listas.service';
import { CreateListaDto } from './dto/create-lista.dto';
import { UpdateListaDto } from './dto/update-lista.dto';
import { ListaResponseDto } from './dto/lista-response.dto';

@ApiTags('Lista')
@Controller('listas')
export class ListaController {
  constructor(private readonly listaService: ListaService) {}

  @ApiOperation({ summary: 'List all Lista records' })
  @Get()
  findAll(): Promise<ListaResponseDto[]> {
    return this.listaService.findAll();
  }

  @ApiOperation({ summary: 'Get a Lista by id' })
  @Get(':id')
  findById(@Param('id') id: number): Promise<ListaResponseDto> {
    return this.listaService.findById(id);
  }

  @ApiOperation({ summary: 'Create a new Lista' })
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateListaDto): Promise<ListaResponseDto> {
    return this.listaService.create(dto);
  }

  @ApiOperation({ summary: 'Update an existing Lista' })
  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() dto: UpdateListaDto,
  ): Promise<ListaResponseDto> {
    return this.listaService.update(id, dto);
  }

  @ApiOperation({ summary: 'Delete a Lista by id' })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id') id: number): Promise<void> {
    return this.listaService.delete(id);
  }
}
