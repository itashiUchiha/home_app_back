import { Appart } from "src/apparts/entities/appart.entity";
import { Rent } from "src/rents/entities/rent.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

export enum typeBuilding{
    IMMEUBLE="IMMEUBLE",
    VILLA="VILLA"
}

@Entity()
export class Building {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    name_building: string;

    @Column()
    typeBuilding:typeBuilding;

    @Column({default:true})
	isSubRent:Boolean

    @Column({default:false})
	isFull:Boolean

    @ManyToOne(type=>User,owner=>owner.buildings,{nullable:true})
    owner:User;

    @OneToMany(type=>Appart,appart=>appart.building,{nullable:true})
    apparts:Appart[];

    @OneToMany(type=>Rent,rent=>rent.building,{nullable:true})
    rents:Rent[];

}
