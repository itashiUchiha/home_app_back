import { IsString, IsInt, IsBoolean, IsEnum } from 'class-validator';
import { typeBuilding } from '../entities/building.entity';

export class CreateBuildingDto {

	@IsString()
	name_building: string;
	
	@IsBoolean()
	isSubRent:Boolean

	@IsBoolean()
	isFull:Boolean

	@IsInt()
	ownerId:number; 
	
	@IsEnum(typeBuilding)
	typeBuilding:typeBuilding;

}
