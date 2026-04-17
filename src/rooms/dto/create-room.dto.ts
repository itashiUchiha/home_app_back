import { IsString, IsInt, Min, IsBoolean } from 'class-validator';

export class CreateRoomDto {

  @IsString()
  name_room:string;

  @IsInt()
  @Min(1)
  longueur:number;

  @IsInt()
  @Min(1)
  largeur:number;

  @IsInt()
  appartId:number;

  @IsBoolean()
  isRented:boolean;

}


