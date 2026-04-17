import { IsString, IsNotEmpty, IsEmail, IsEnum } from "class-validator";
import { Role } from "../entities/user.entity";

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  first_name: string;

  @IsString()
  @IsNotEmpty()
  last_name: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsEnum(Role)
  role: Role;
  @IsString()
  password:string
}