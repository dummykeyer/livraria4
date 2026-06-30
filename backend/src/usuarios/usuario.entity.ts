import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Lista } from '../listas/lista.entity';
import { Categoria } from '../categorias/categoria.entity';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'nome', nullable: false })
  nome!: string;

  @Column({ name: 'email', nullable: false })
  email!: string;

  @Column({ name: 'senha_hash', nullable: false })
  senhaHash!: string;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm?: Date;

  @OneToMany(() => Lista, (lista) => lista.usuario, { cascade: true })
  listas?: Lista[];

  @OneToMany(() => Categoria, (categoria) => categoria.usuario, { cascade: true })
  categorias?: Categoria[];

}
