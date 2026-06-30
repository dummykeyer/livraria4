import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, NotFoundException, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { UsuarioController } from './usuarios.controller';
import { UsuarioService } from './usuarios.service';

describe('UsuarioController', () => {
  let app: INestApplication;
  const mockUsuarioService = {
    findAll: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsuarioController],
      providers: [{ provide: UsuarioService, useValue: mockUsuarioService }],
    }).compile();

    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterEach(() => jest.clearAllMocks());
  afterAll(() => app.close());

  it('POST /usuarios returns 201', async () => {
    mockUsuarioService.create.mockResolvedValue({ id: 1, nome: "sample", email: "sample", senhaHash: "sample", criadoEm: new Date() });

    await request.default(app.getHttpServer())
      .post('/usuarios')
      .send({ nome: "sample", email: "sample", senhaHash: "sample" })
      .expect(201)
      .expect((res) => {
        expect(res.body.id).toBeDefined();
      });
  });

  it('GET /usuarios/:id returns 404 when missing', async () => {
    mockUsuarioService.findById.mockRejectedValue(
      Object.assign(new NotFoundException('not found'), { status: 404 }),
    );

    await request.default(app.getHttpServer())
      .get('/usuarios/1')
      .expect(404);
  });
});
