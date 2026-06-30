import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './categoria.entity';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { CategoriaResponseDto } from './dto/categoria-response.dto';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>,
  ) {}

  async findAll(): Promise<CategoriaResponseDto[]> {
    const entities = await this.categoriaRepository.find();
    return entities.map((entity) => this.toResponse(entity));
  }

  async findById(id: number): Promise<CategoriaResponseDto> {
    const entity = await this.categoriaRepository.findOne({ where: { id } as any });
    if (!entity) {
      throw new NotFoundException(`Categoria not found: ${id}`);
    }
    return this.toResponse(entity);
  }

  async create(dto: CreateCategoriaDto): Promise<CategoriaResponseDto> {
    const entity = this.categoriaRepository.create({
      nome: dto.nome,
      cor: dto.cor,
      usuario: dto.usuarioId != null ? { id: dto.usuarioId } : undefined,
    });
    const saved = await this.categoriaRepository.save(entity);
    return this.toResponse(saved);
  }

  async update(id: number, dto: UpdateCategoriaDto): Promise<CategoriaResponseDto> {
    const entity = await this.categoriaRepository.findOne({ where: { id } as any });
    if (!entity) {
      throw new NotFoundException(`Categoria not found: ${id}`);
    }
    if (dto.nome !== undefined) entity.nome = dto.nome;
    if (dto.cor !== undefined) entity.cor = dto.cor;
    if (dto.usuarioId !== undefined) entity.usuario = { id: dto.usuarioId } as any;
    const saved = await this.categoriaRepository.save(entity);
    return this.toResponse(saved);
  }

  async delete(id: number): Promise<void> {
    const result = await this.categoriaRepository.delete(id as any);
    if (result.affected === 0) {
      throw new NotFoundException(`Categoria not found: ${id}`);
    }
  }

  private toResponse(entity: Categoria): CategoriaResponseDto {
    return {
      id: entity.id,
      nome: entity.nome,
      cor: entity.cor,
      criadoEm: entity.criadoEm,
      usuarioId: entity.usuario?.id ?? undefined,
    };
  }
}
