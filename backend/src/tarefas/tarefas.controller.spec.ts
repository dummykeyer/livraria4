import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, NotFoundException, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { TarefaController } from './tarefas.controller';
import { TarefaService } from './tarefas.service';

describe('TarefaController', () => {
  let app: INestApplication;
  const mockTarefaService = {
    findAll: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TarefaController],
      providers: [{ provide: TarefaService, useValue: mockTarefaService }],
    }).compile();

    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterEach(() => jest.clearAllMocks());
  afterAll(() => app.close());

  it('POST /tarefas returns 201', async () => {
    mockTarefaService.create.mockResolvedValue({ id: 1, titulo: "sample", descricao: "sample", status: "sample", prioridade: "sample", dataLimite: new Date(), concluidaEm: new Date(), criadoEm: new Date(), atualizadoEm: new Date(), listaId: 1, categoriaId: 1 });

    await request.default(app.getHttpServer())
      .post('/tarefas')
      .send({ titulo: "sample", descricao: "sample", status: "sample", prioridade: "sample", dataLimite: new Date(), concluidaEm: new Date(), listaId: 1, categoriaId: 1 })
      .expect(201)
      .expect((res) => {
        expect(res.body.id).toBeDefined();
      });
  });

  it('GET /tarefas/:id returns 404 when missing', async () => {
    mockTarefaService.findById.mockRejectedValue(
      Object.assign(new NotFoundException('not found'), { status: 404 }),
    );

    await request.default(app.getHttpServer())
      .get('/tarefas/1')
      .expect(404);
  });
});
