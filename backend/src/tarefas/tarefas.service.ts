import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tarefa } from './tarefa.entity';
import { CreateTarefaDto } from './dto/create-tarefa.dto';
import { UpdateTarefaDto } from './dto/update-tarefa.dto';
import { TarefaResponseDto } from './dto/tarefa-response.dto';

@Injectable()
export class TarefaService {
  constructor(
    @InjectRepository(Tarefa)
    private readonly tarefaRepository: Repository<Tarefa>,
  ) {}

  async findAll(): Promise<TarefaResponseDto[]> {
    const entities = await this.tarefaRepository.find();
    return entities.map((entity) => this.toResponse(entity));
  }

  async findById(id: number): Promise<TarefaResponseDto> {
    const entity = await this.tarefaRepository.findOne({ where: { id } as any });
    if (!entity) {
      throw new NotFoundException(`Tarefa not found: ${id}`);
    }
    return this.toResponse(entity);
  }

  async create(dto: CreateTarefaDto): Promise<TarefaResponseDto> {
    const entity = this.tarefaRepository.create({
      titulo: dto.titulo,
      descricao: dto.descricao,
      status: dto.status,
      prioridade: dto.prioridade,
      dataLimite: dto.dataLimite,
      concluidaEm: dto.concluidaEm,
      lista: dto.listaId != null ? { id: dto.listaId } : undefined,
      categoria: dto.categoriaId != null ? { id: dto.categoriaId } : undefined,
    });
    const saved = await this.tarefaRepository.save(entity);
    return this.toResponse(saved);
  }

  async update(id: number, dto: UpdateTarefaDto): Promise<TarefaResponseDto> {
    const entity = await this.tarefaRepository.findOne({ where: { id } as any });
    if (!entity) {
      throw new NotFoundException(`Tarefa not found: ${id}`);
    }
    if (dto.titulo !== undefined) entity.titulo = dto.titulo;
    if (dto.descricao !== undefined) entity.descricao = dto.descricao;
    if (dto.status !== undefined) entity.status = dto.status;
    if (dto.prioridade !== undefined) entity.prioridade = dto.prioridade;
    if (dto.dataLimite !== undefined) entity.dataLimite = dto.dataLimite;
    if (dto.concluidaEm !== undefined) entity.concluidaEm = dto.concluidaEm;
    if (dto.listaId !== undefined) entity.lista = { id: dto.listaId } as any;
    if (dto.categoriaId !== undefined) entity.categoria = { id: dto.categoriaId } as any;
    const saved = await this.tarefaRepository.save(entity);
    return this.toResponse(saved);
  }

  async delete(id: number): Promise<void> {
    const result = await this.tarefaRepository.delete(id as any);
    if (result.affected === 0) {
      throw new NotFoundException(`Tarefa not found: ${id}`);
    }
  }

  private toResponse(entity: Tarefa): TarefaResponseDto {
    return {
      id: entity.id,
      titulo: entity.titulo,
      descricao: entity.descricao,
      status: entity.status,
      prioridade: entity.prioridade,
      dataLimite: entity.dataLimite,
      concluidaEm: entity.concluidaEm,
      criadoEm: entity.criadoEm,
      atualizadoEm: entity.atualizadoEm,
      listaId: entity.lista?.id ?? undefined,
      categoriaId: entity.categoria?.id ?? undefined,
    };
  }
}
