import { TypeRent } from "../entities/rent.entity";

export class CreateRentDto {
    typeRent:TypeRent;
    startDate: Date;
    endDate: Date;
    isActivate:Boolean;
    appartId:number;
    roomId:number;
    buildingId:number;
    usersId:number;
}
