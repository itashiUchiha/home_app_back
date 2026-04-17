import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRentDto } from './dto/create-rent.dto';
import { UpdateRentDto } from './dto/update-rent.dto';
import { DataSource, Repository } from 'typeorm';
import { Rent } from './entities/rent.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Appart } from 'src/apparts/entities/appart.entity';
import { Building } from 'src/buildings/entities/building.entity';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class RentsService {
  constructor(
    @InjectRepository(Rent)
    private readonly rentRepo:Repository<Rent>,
    @InjectRepository(Appart)
    private readonly appartRepo:Repository<Appart>,
    @InjectRepository(Building)
    private readonly buildingRepo:Repository<Building>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private readonly datasource:DataSource
  ){}
  async create(createRentDto: CreateRentDto) {

    await this.creationChecking(createRentDto)
    return this.rentRepo.save(createRentDto)
  }

  async createMany(createRentDtos: CreateRentDto[]) {
    const queryRunner= this.datasource.createQueryRunner()
    await queryRunner.connect()
    await queryRunner.startTransaction()
    try {
        for(const rent of createRentDtos){
        await this.creationChecking(rent)
         const newRent=queryRunner.manager.create(Rent,rent)
         queryRunner.manager.save(newRent)
        
    }
    //await queryRunner.commitTransaction()
    } catch (error) {
      throw error
    }finally{
      queryRunner.release()
    }

  }
  findAll() {
    return 'ok';
  }

  findOne(id: number) {
    return `This action returns a ${id} rent`;
  }

  update(id: number, updateRentDto: UpdateRentDto) {
    return `This action updates a #${id} rent`;
  }

  remove(id: number) {
    return `This action removes a #${id} rent`;
  }

  private async creationChecking(createRentDto: CreateRentDto){
    const isBuildingExist= await  this.buildingRepo.findOneBy({id:createRentDto.buildingId})
    const appart = await this.appartRepo.findOneBy({id:createRentDto.appartId})
    const isUserExit= await this.appartRepo.findOneBy({id:createRentDto.usersId})
    if(!isUserExit){
        throw new  NotFoundException(`this user ${createRentDto.usersId} does not exit`)
    }
    if(!isBuildingExist){
        throw new  NotFoundException(`this building ${createRentDto.buildingId} does not exit`)
    }
    if(!appart){
        throw new  NotFoundException(`this appart ${createRentDto.appartId} does not exit`)
    }
    if(appart.isRented){
        throw new ConflictException(`this appart ${appart.appart_name} is already rented`)
    }

  }

}
