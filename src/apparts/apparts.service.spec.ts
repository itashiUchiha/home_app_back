import { Test, TestingModule } from '@nestjs/testing';
import { AppartsService } from './apparts.service';

describe('AppartsService', () => {
  let service: AppartsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppartsService],
    }).compile();

    service = module.get<AppartsService>(AppartsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
