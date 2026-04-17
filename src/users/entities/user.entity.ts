import { IsEmail } from 'class-validator';
import { Appart } from 'src/apparts/entities/appart.entity';
import { Building } from 'src/buildings/entities/building.entity';
import { Rent } from 'src/rents/entities/rent.entity';
import { Room } from 'src/rooms/entities/room.entity';
import {Entity,Column,PrimaryGeneratedColumn, ManyToOne, OneToOne,OneToMany, DeleteDateColumn} from 'typeorm';

export enum Role{
    ADMIN="ADMIN",
    OWNER="OWNER",
    TENANT="TENANT"
}

@Entity()
export class User{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    first_name:string;

    @Column()
    last_name:string;
    
    @Column({unique:true})
    @IsEmail()
    email:string;

    @Column()
    phone:string;

    @Column()
    role:Role;

    @DeleteDateColumn({nullable: true})
    deletedAt?:Date;
    
    @Column()
    password:string

    @OneToMany(type=>Rent,rent=>rent.users,{nullable:true})
    rents:Rent[];

    @OneToMany(type=>Building,building=>building.owner,{nullable:true})
    buildings:Building[];

}


