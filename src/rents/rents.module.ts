import { Module } from '@nestjs/common';
import { RentsService } from './rents.service';
import { RentsController } from './rents.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rent } from './entities/rent.entity';
import { User } from 'src/users/entities/user.entity';
import { Appart } from 'src/apparts/entities/appart.entity';
import { Building } from 'src/buildings/entities/building.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Rent,User,Building,Appart])],
  controllers: [RentsController],
  providers: [RentsService],
})
export class RentsModule {}
