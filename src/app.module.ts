import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {TypeOrmModule} from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';
import { BuildingsModule } from './buildings/buildings.module';
import { AppartsModule } from './apparts/apparts.module';
import { RoomsModule } from './rooms/rooms.module';
import { Room } from './rooms/entities/room.entity';
import { Appart } from './apparts/entities/appart.entity';
import { Building } from './buildings/entities/building.entity';
import { RentsModule } from './rents/rents.module';
import { Rent } from './rents/entities/rent.entity';
import { AuthModule } from './auth/auth.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type:'sqlite',
      database:'db3.sqlite',
      autoLoadEntities:true,
      entities: [User, Room, Appart, Building,Rent],
      synchronize:true,
      invalidWhereValuesBehavior:{
        undefined:"throw",
        null:"throw"
      }
    }),
    UsersModule,
    BuildingsModule,
    AppartsModule,
    RoomsModule,
    RentsModule,
    AuthModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
