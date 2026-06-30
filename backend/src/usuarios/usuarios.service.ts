import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { UsuarioResponseDto } from './dto/usuario-response.dto';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async findAll(): Promise<UsuarioResponseDto[]> {
    const entities = await this.usuarioRepository.find();
    return entities.map((entity) => this.toResponse(entity));
  }

  async findById(id: number): Promise<UsuarioResponseDto> {
    const entity = await this.usuarioRepository.findOne({ where: { id } as any });
    if (!entity) {
      throw new NotFoundException(`Usuario not found: ${id}`);
    }
    return this.toResponse(entity);
  }

  async create(dto: CreateUsuarioDto): Promise<UsuarioResponseDto> {
    const entity = this.usuarioRepository.create({
      nome: dto.nome,
      email: dto.email,
      senhaHash: dto.senhaHash,
    });
    const saved = await this.usuarioRepository.save(entity);
    return this.toResponse(saved);
  }

  async update(id: number, dto: UpdateUsuarioDto): Promise<UsuarioResponseDto> {
    const entity = await this.usuarioRepository.findOne({ where: { id } as any });
    if (!entity) {
      throw new NotFoundException(`Usuario not found: ${id}`);
    }
    if (dto.nome !== undefined) entity.nome = dto.nome;
    if (dto.email !== undefined) entity.email = dto.email;
    if (dto.senhaHash !== undefined) entity.senhaHash = dto.senhaHash;
    const saved = await this.usuarioRepository.save(entity);
    return this.toResponse(saved);
  }

  async delete(id: number): Promise<void> {
    const result = await this.usuarioRepository.delete(id as any);
    if (result.affected === 0) {
      throw new NotFoundException(`Usuario not found: ${id}`);
    }
  }

  private toResponse(entity: Usuario): UsuarioResponseDto {
    return {
      id: entity.id,
      nome: entity.nome,
      email: entity.email,
      senhaHash: entity.senhaHash,
      criadoEm: entity.criadoEm,
    };
  }
}
