import { Logger,Injectable,ConflictException, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { DataSource, Repository } from 'typeorm';
import {paginate,Pagination,IPaginationOptions} from  'nestjs-typeorm-paginate';
@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private dataSource:DataSource
  ){}

  async create(createUserDto: CreateUserDto) {
    //check if email is not existant
    const existingUser= await this.userRepository.findOneBy({email:createUserDto.email})
    if(existingUser){
      throw new ConflictException("Email alreaddy existant")
    }
    return this.userRepository.save(createUserDto);
  }

  async createMany(createUserDto: CreateUserDto[]) {
    //check if email is not existant
    //let's first check if the email already exist
    const queryRunner=this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      for(const userDto of createUserDto){
        const existingUser= await this.userRepository.findOneBy({email:userDto.email})
        if(existingUser){
          throw new ConflictException("Email "+ userDto.email +"already exist")
        }
        const user = queryRunner.manager.create(User,userDto)
        await queryRunner.manager.save(user);
      }

      await queryRunner.commitTransaction();

      return { message: "Users created successfully" };
    } catch (error) {
      // rollback
      this.logger.error(error);
      await queryRunner.rollbackTransaction();
      throw error;
    }finally{
      await queryRunner.release()
    }
    
  }

  async findAll(options:IPaginationOptions):Promise<Pagination<User>> {
    return paginate<User>(this.userRepository,options);
  }


  async findOne(id: number) {
   const user = await this.userRepository.findOneBy({id:id})
   if(!user){
    throw new NotFoundException(`the User with  id ${id} does not exit`);
   }
   return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const userUpdate= await this.userRepository.preload({
      id,
      ...updateUserDto
    })
    if(!userUpdate){
      throw new NotFoundException(`the User with  id ${id} does not exit`);
    }
    return this.userRepository.save(userUpdate);
  }

  async remove(id: number) {
    const userRemoved= await this.userRepository.findOneBy({id:id})
    if(!userRemoved){
      throw new NotFoundException(`the User with  id ${id} does not exit`);
    }
    
    return this.userRepository.softRemove(userRemoved);
  }
}
