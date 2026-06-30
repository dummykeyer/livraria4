import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, NotFoundException, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { ListaController } from './listas.controller';
import { ListaService } from './listas.service';

describe('ListaController', () => {
  let app: INestApplication;
  const mockListaService = {
    findAll: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ListaController],
      providers: [{ provide: ListaService, useValue: mockListaService }],
    }).compile();

    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterEach(() => jest.clearAllMocks());
  afterAll(() => app.close());

  it('POST /listas returns 201', async () => {
    mockListaService.create.mockResolvedValue({ id: 1, titulo: "sample", descricao: "sample", criadoEm: new Date(), usuarioId: 1 });

    await request.default(app.getHttpServer())
      .post('/listas')
      .send({ titulo: "sample", descricao: "sample", usuarioId: 1 })
      .expect(201)
      .expect((res) => {
        expect(res.body.id).toBeDefined();
      });
  });

  it('GET /listas/:id returns 404 when missing', async () => {
    mockListaService.findById.mockRejectedValue(
      Object.assign(new NotFoundException('not found'), { status: 404 }),
    );

    await request.default(app.getHttpServer())
      .get('/listas/1')
      .expect(404);
  });
});
