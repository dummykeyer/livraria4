import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Lista } from '../listas/lista.entity';
import { Categoria } from '../categorias/categoria.entity';

@Entity('tarefas')
export class Tarefa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'titulo', nullable: false })
  titulo!: string;

  @Column({ name: 'descricao' })
  descricao?: string;

  @Column({ name: 'status', nullable: false })
  status?: string;

  @Column({ name: 'prioridade', nullable: false })
  prioridade?: string;

  @Column({ name: 'data_limite' })
  dataLimite?: Date;

  @Column({ name: 'concluida_em' })
  concluidaEm?: Date;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm?: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm?: Date;

  @ManyToOne(() => Lista, { lazy: true })
  @JoinColumn({ name: 'lista_id' })
  lista!: Lista;

  @ManyToOne(() => Categoria, { lazy: true })
  @JoinColumn({ name: 'categoria_id' })
  categoria?: Categoria;

}
