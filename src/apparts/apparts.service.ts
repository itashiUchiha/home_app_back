import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAppartDto } from './dto/create-appart.dto';
import { UpdateAppartDto } from './dto/update-appart.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Building } from 'src/buildings/entities/building.entity';
import { Appart } from './entities/appart.entity';
import { Repository,DataSource } from 'typeorm';

@Injectable()
export class AppartsService {

  constructor(
    @InjectRepository(Building)
    private readonly buildingRepo:Repository<Building>,
    @InjectRepository(Appart)
    private readonly appartRepo:Repository<Appart>,
    private readonly datasource:DataSource

  ){}
  async create(createAppartDto: CreateAppartDto) {
    //verifier si le building exist
    //verifier si le nom de l'appart exist deja
    const building= await  this.buildingRepo.findOneBy({id:createAppartDto.buildingId})
    const appartExisting = await this.appartRepo.exists({
    where: {
      building: { id: createAppartDto.buildingId },
      floor_number: createAppartDto.floor_number,
      unitLetter:createAppartDto.unitLetter
    }
  });
    //const isNameAppartExist= await  this.appartRepo.existsBy({id:createAppartDto.buildingId})
    if(!building){
          throw new NotFoundException(`this building ${createAppartDto.buildingId} do not exist` )
    }
    if(appartExisting){
          throw new NotFoundException(`this building ${createAppartDto.buildingId} already have this appart` )
    }


    let appart:Appart =this.appartRepo.create(createAppartDto)
    appart.building=building
    appart.appart_name=`${building.id}_floor_${appart.floor_number}_unit_${appart.unitLetter}`
    //adding the appart
    return this.appartRepo.save(appart)

  }

  async createMany(createAppartDtos:CreateAppartDto[]){
    const queryRunner=this.datasource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      for (const appart of  createAppartDtos){
        const building= await  this.buildingRepo.findOneBy({id:appart.buildingId})

        if(!building){
        throw new NotFoundException(`this building ${appart.buildingId} do not exist` )
          }
           const appartExisting = await this.appartRepo.exists({
                where: {
                  building: { id: appart.buildingId },
                  floor_number: appart.floor_number,
                  unitLetter:appart.unitLetter
                }
          });
          if(appartExisting){
          throw new NotFoundException(`this building ${appart.buildingId} already have this appart` )
          }
        const newAppart =queryRunner.manager.create(Appart,appart)
         newAppart.building=building
         newAppart.appart_name=`${building.id}_floor_${appart.floor_number}_unit_${appart.unitLetter}`
        await queryRunner.manager.save(newAppart)
      }

     await queryRunner.commitTransaction();

      
    } catch (error) {
      throw error
    }finally{
      await queryRunner.release()
    }
  }

  findAll() {
    return `This action returns all apparts`;
  }

  findOne(id: number) {
    return `This action returns a #${id} appart`;
  }

  findbyBuilding(idBuilding:number){
    return `pass`
  }

   findbyIsSubrent(idUser:number){
    return `pass`
  }
  


  update(id: number, updateAppartDto: UpdateAppartDto) {
    return `This action updates a #${id} appart`;
  }

  remove(id: number) {
    return `This action removes a #${id} appart`;
  }
}
