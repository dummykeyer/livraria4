import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { TarefaService } from './tarefas.service';
import { Tarefa } from './tarefa.entity';

describe('TarefaService', () => {
  let service: TarefaService;
  let repo: jest.Mocked<Repository<Tarefa>>;

  const mockRepo = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TarefaService,
        { provide: getRepositoryToken(Tarefa), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<TarefaService>(TarefaService);
    repo = module.get(getRepositoryToken(Tarefa));
  });

  afterEach(() => jest.clearAllMocks());

  it('create persists and returns response', async () => {
    const dto = { titulo: "sample", descricao: "sample", status: "sample", prioridade: "sample", dataLimite: new Date(), concluidaEm: new Date(), listaId: 1, categoriaId: 1 };
    const entity = { id: 1, ...dto };
    mockRepo.create.mockReturnValue(entity);
    mockRepo.save.mockResolvedValue(entity);

    const result = await service.create(dto as any);

    expect(result.id).toBeDefined();
    expect(mockRepo.save).toHaveBeenCalled();
  });

  it('findById throws NotFoundException when missing', async () => {
    mockRepo.findOne.mockResolvedValue(null);

    await expect(service.findById(1)).rejects.toThrow(NotFoundException);
  });

  it('delete throws NotFoundException when missing', async () => {
    mockRepo.delete.mockResolvedValue({ affected: 0 });

    await expect(service.delete(1)).rejects.toThrow(NotFoundException);
  });
});
