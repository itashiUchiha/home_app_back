import { Test, TestingModule } from '@nestjs/testing';
import { AppartsController } from './apparts.controller';
import { AppartsService } from './apparts.service';

describe('AppartsController', () => {
  let controller: AppartsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppartsController],
      providers: [AppartsService],
    }).compile();

    controller = module.get<AppartsController>(AppartsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
