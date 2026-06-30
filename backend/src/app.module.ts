import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthController } from './health.controller';
import { UsuarioModule } from './usuarios/usuarios.module';
import { ListaModule } from './listas/listas.module';
import { CategoriaModule } from './categorias/categorias.module';
import { TarefaModule } from './tarefas/tarefas.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'db.sqlite',
      synchronize: true,
      autoLoadEntities: true,
    }),
    UsuarioModule,
    ListaModule,
    CategoriaModule,
    TarefaModule,
  ],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
