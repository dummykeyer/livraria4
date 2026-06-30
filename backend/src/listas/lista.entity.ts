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

@Entity('listas')
export class Lista {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'titulo', nullable: false })
  titulo!: string;

  @Column({ name: 'descricao' })
  descricao?: string;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm?: Date;

  @ManyToOne(() => Usuario, { lazy: true })
  @JoinColumn({ name: 'usuario_id' })
  usuario!: Usuario;

  @OneToMany(() => Tarefa, (tarefa) => tarefa.lista, { cascade: true })
  tarefas?: Tarefa[];

}
