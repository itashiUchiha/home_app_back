import { Module } from '@nestjs/common';
import { AppartsService } from './apparts.service';
import { AppartsController } from './apparts.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Building } from 'src/buildings/entities/building.entity';
import { Appart } from './entities/appart.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Building,Appart])],
  controllers: [AppartsController],
  providers: [AppartsService],
})
export class AppartsModule {}
