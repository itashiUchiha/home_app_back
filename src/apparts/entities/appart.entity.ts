import { Building } from "src/buildings/entities/building.entity";
import { Rent } from "src/rents/entities/rent.entity";
import { Room } from "src/rooms/entities/room.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";


export enum UnitLetter{
    A="A",
    B="B",
    C="C",
    D="D",
    E="E"
}

@Entity()
export class Appart {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    floor_number: number;

    @Column()
    appart_name:String

    @Column()
    number_room: number;

    @Column()  
    unitLetter:UnitLetter;

    @Column({default:false})
    isSubRent:boolean

    @Column({default:false})
    isRented:boolean

    @ManyToOne(type=>Building,building=>building.apparts)
    building:Building;

    @OneToMany(type=>Room,rooms=>rooms.appart,{nullable:true,onDelete:"CASCADE"})
    rooms:Room[];

    @OneToMany(type=>Rent,rent=>rent.appart,{nullable:true})
    rents:Rent[];
}
