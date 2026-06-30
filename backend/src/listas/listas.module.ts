import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lista } from './lista.entity';
import { ListaController } from './listas.controller';
import { ListaService } from './listas.service';

@Module({
  imports: [TypeOrmModule.forFeature([Lista])],
  controllers: [ListaController],
  providers: [ListaService],
  exports: [ListaService],
})
export class ListaModule {}
