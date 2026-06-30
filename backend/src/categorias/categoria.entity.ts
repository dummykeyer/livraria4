import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import { Tarefa } from '../tarefas/tarefa.entity';

@Entity('categorias')
export class Categoria {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'nome', nullable: false })
  nome!: string;

  @Column({ name: 'cor' })
  cor?: string;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm?: Date;

  @ManyToOne(() => Usuario, { lazy: true })
  @JoinColumn({ name: 'usuario_id' })
  usuario!: Usuario;

  @OneToMany(() => Tarefa, (tarefa) => tarefa.categoria, { cascade: true })
  tarefas?: Tarefa[];

}
