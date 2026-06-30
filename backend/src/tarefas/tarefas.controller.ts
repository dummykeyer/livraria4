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
import { TarefaService } from './tarefas.service';
import { CreateTarefaDto } from './dto/create-tarefa.dto';
import { UpdateTarefaDto } from './dto/update-tarefa.dto';
import { TarefaResponseDto } from './dto/tarefa-response.dto';

@ApiTags('Tarefa')
@Controller('tarefas')
export class TarefaController {
  constructor(private readonly tarefaService: TarefaService) {}

  @ApiOperation({ summary: 'List all Tarefa records' })
  @Get()
  findAll(): Promise<TarefaResponseDto[]> {
    return this.tarefaService.findAll();
  }

  @ApiOperation({ summary: 'Get a Tarefa by id' })
  @Get(':id')
  findById(@Param('id') id: number): Promise<TarefaResponseDto> {
    return this.tarefaService.findById(id);
  }

  @ApiOperation({ summary: 'Create a new Tarefa' })
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateTarefaDto): Promise<TarefaResponseDto> {
    return this.tarefaService.create(dto);
  }

  @ApiOperation({ summary: 'Update an existing Tarefa' })
  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() dto: UpdateTarefaDto,
  ): Promise<TarefaResponseDto> {
    return this.tarefaService.update(id, dto);
  }

  @ApiOperation({ summary: 'Delete a Tarefa by id' })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id') id: number): Promise<void> {
    return this.tarefaService.delete(id);
  }
}
