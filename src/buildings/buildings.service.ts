import { ConflictException, Injectable,NotFoundException } from '@nestjs/common';
import { CreateBuildingDto } from './dto/create-building.dto';
import { UpdateBuildingDto } from './dto/update-building.dto';
import { And, DataSource, QueryBuilder, Repository } from 'typeorm';
import { Building } from './entities/building.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Role, User } from 'src/users/entities/user.entity';

@Injectable()
export class BuildingsService {
  private readonly 
  constructor(
    @InjectRepository(Building)
    private buildingRepo: Repository<Building>,
    @InjectRepository(User)
    private userRepo: Repository<User>,

    private readonly datasource:DataSource
  ){}
  async create(createBuildingDto: CreateBuildingDto) {
    const exist = await this.buildingRepo.existsBy({name_building:createBuildingDto.name_building})
    const isIdOwner=await this.userRepo.existsBy({id:createBuildingDto.ownerId,role:Role.OWNER})
    if(exist){
      throw new ConflictException(`Building with name ${createBuildingDto.name_building} already exit`)   
    } 
    if(!isIdOwner){
      throw new NotFoundException(`Any owner for the id ${createBuildingDto.ownerId} was found`)
    }
                                 
    return this.buildingRepo.save(createBuildingDto);
  }

  async createMany(createBuildingDto: CreateBuildingDto[]) {
    // first verifier si on exist 
    const queryRunner=this.datasource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
       for(const building of createBuildingDto){
          const exist = await this.buildingRepo.existsBy({name_building:building.name_building});
          const isIdOwner=await this.userRepo.existsBy({id:building.ownerId,role:Role.OWNER});

          if(exist){
              throw new ConflictException(`Building with name ${building.name_building} already  exit`)   
          }  
          if(!isIdOwner){
              throw new NotFoundException(`Any owner for the id ${building.ownerId} was found`)
          }  
          const newBuilding =queryRunner.manager.create(Building,building);
          await queryRunner.manager.save(newBuilding)
       }
       await queryRunner.commitTransaction();
    } catch (error) {
      throw error;
    }finally{
      await queryRunner.release()
    }
       
    return 'all building was created'
  }

  findAll() {
    return `This action returns all buildings`;
  }

  findOne(id: number) {
    return `This action returns a #${id} building`;
  }

  update(id: number, updateBuildingDto: UpdateBuildingDto) {
    return `This action updates a #${id} building`;
  }

  remove(id: number) {
    return `This action removes a #${id} building`;
  }
}
