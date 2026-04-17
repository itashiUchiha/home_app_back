import { IsString, IsInt, Min, IsBoolean, isString } from 'class-validator';
import { UnitLetter } from '../entities/appart.entity';

export class CreateAppartDto {

  @IsInt()
  @Min(0)
  floor_number: number;
  
  @IsString()
  unitLetter:UnitLetter;

  @IsInt()
  @Min(1)
  number_room: number;

  @IsInt()
  buildingId: number;

  @IsBoolean()
  isSubRent:boolean;

  @IsBoolean()
  isRented:boolean;
  

}
