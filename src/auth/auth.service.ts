import { Injectable, UnauthorizedException } from '@nestjs/common';
import { loginAuthDto } from './dto/login-auth-dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import {JwtService} from '@nestjs/jwt'

@Injectable()
export class AuthService {

    constructor(
        @InjectRepository(User)
        private userRepo:Repository<User>,
        private jwtService:JwtService
){} 
  
    async signIn(loginDto: loginAuthDto) {
        // check if the user exit first
        const user= await this.userRepo.findOneBy({email:loginDto.email}) 
        if(!user || user.password!==loginDto.password){
            throw new UnauthorizedException()
        }
        
        const payload ={
            sub:user.id, 
            first_name:user.first_name,
            last_name:user.last_name,
            email:user.email,
            role:user.role
        };
     
        return {
            access_token: await this.jwtService.signAsync(payload),
        };
}
}
