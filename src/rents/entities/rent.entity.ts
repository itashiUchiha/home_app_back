import { Appart } from 'src/apparts/entities/appart.entity';
import { Building } from 'src/buildings/entities/building.entity';
import { Room } from 'src/rooms/entities/room.entity';
import { User } from 'src/users/entities/user.entity';
import {Entity,Column,PrimaryGeneratedColumn, ManyToOne, OneToOne} from 'typeorm';

export enum TypeRent{
    APPART="APPART",
    ROOM="ROOM",
    BUILDING="BUILDING"
}

@Entity()
export class Rent {

    @PrimaryGeneratedColumn()
    id:number

    @Column()
    typeRent:TypeRent

    @Column()
    startDate: Date;

    @Column({ nullable: true })
    endDate: Date;

    @Column({default:true})
    isActivate:Boolean

    @ManyToOne( type=>Appart, appart=>appart.rents,{nullable:true})
    appart:Appart

    @ManyToOne(type=>Room,room=>room.rents,{nullable:true})
    room:Room

    @ManyToOne(type=>Building,building=>building.rents,{nullable:true})
    building:Building

    @ManyToOne(type=>User,user=>user.rents)
    users:User
    
}
