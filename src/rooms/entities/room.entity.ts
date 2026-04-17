import { Appart } from "src/apparts/entities/appart.entity";
import { Rent } from "src/rents/entities/rent.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Room {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name_room: string;

    @Column()
    longueur: number;

    @Column()
    largeur: number;

    @Column({default:false})
    isRented:boolean;

    @ManyToOne(type=>Appart, appart=>appart.rooms)
    appart: Appart;

    @OneToMany(type=>Rent,rent=>rent.room,{nullable:true})
    rents:Rent[]

}
