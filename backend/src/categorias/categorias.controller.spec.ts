import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, NotFoundException, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { CategoriaController } from './categorias.controller';
import { CategoriaService } from './categorias.service';

describe('CategoriaController', () => {
  let app: INestApplication;
  const mockCategoriaService = {
    findAll: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoriaController],
      providers: [{ provide: CategoriaService, useValue: mockCategoriaService }],
    }).compile();

    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterEach(() => jest.clearAllMocks());
  afterAll(() => app.close());

  it('POST /categorias returns 201', async () => {
    mockCategoriaService.create.mockResolvedValue({ id: 1, nome: "sample", cor: "sample", criadoEm: new Date(), usuarioId: 1 });

    await request.default(app.getHttpServer())
      .post('/categorias')
      .send({ nome: "sample", cor: "sample", usuarioId: 1 })
      .expect(201)
      .expect((res) => {
        expect(res.body.id).toBeDefined();
      });
  });

  it('GET /categorias/:id returns 404 when missing', async () => {
    mockCategoriaService.findById.mockRejectedValue(
      Object.assign(new NotFoundException('not found'), { status: 404 }),
    );

    await request.default(app.getHttpServer())
      .get('/categorias/1')
      .expect(404);
  });
});
