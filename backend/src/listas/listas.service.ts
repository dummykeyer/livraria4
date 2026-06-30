import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lista } from './lista.entity';
import { CreateListaDto } from './dto/create-lista.dto';
import { UpdateListaDto } from './dto/update-lista.dto';
import { ListaResponseDto } from './dto/lista-response.dto';

@Injectable()
export class ListaService {
  constructor(
    @InjectRepository(Lista)
    private readonly listaRepository: Repository<Lista>,
  ) {}

  async findAll(): Promise<ListaResponseDto[]> {
    const entities = await this.listaRepository.find();
    return entities.map((entity) => this.toResponse(entity));
  }

  async findById(id: number): Promise<ListaResponseDto> {
    const entity = await this.listaRepository.findOne({ where: { id } as any });
    if (!entity) {
      throw new NotFoundException(`Lista not found: ${id}`);
    }
    return this.toResponse(entity);
  }

  async create(dto: CreateListaDto): Promise<ListaResponseDto> {
    const entity = this.listaRepository.create({
      titulo: dto.titulo,
      descricao: dto.descricao,
      usuario: dto.usuarioId != null ? { id: dto.usuarioId } : undefined,
    });
    const saved = await this.listaRepository.save(entity);
    return this.toResponse(saved);
  }

  async update(id: number, dto: UpdateListaDto): Promise<ListaResponseDto> {
    const entity = await this.listaRepository.findOne({ where: { id } as any });
    if (!entity) {
      throw new NotFoundException(`Lista not found: ${id}`);
    }
    if (dto.titulo !== undefined) entity.titulo = dto.titulo;
    if (dto.descricao !== undefined) entity.descricao = dto.descricao;
    if (dto.usuarioId !== undefined) entity.usuario = { id: dto.usuarioId } as any;
    const saved = await this.listaRepository.save(entity);
    return this.toResponse(saved);
  }

  async delete(id: number): Promise<void> {
    const result = await this.listaRepository.delete(id as any);
    if (result.affected === 0) {
      throw new NotFoundException(`Lista not found: ${id}`);
    }
  }

  private toResponse(entity: Lista): ListaResponseDto {
    return {
      id: entity.id,
      titulo: entity.titulo,
      descricao: entity.descricao,
      criadoEm: entity.criadoEm,
      usuarioId: entity.usuario?.id ?? undefined,
    };
  }
}
