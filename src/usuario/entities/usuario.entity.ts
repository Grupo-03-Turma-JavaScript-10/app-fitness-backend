import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'tb_usuarios'})
 export class Usuario{
    @PrimaryGeneratedColumn()
    id:number;

    @IsNotEmpty()
    @Column({length:100,nullable:false})
    nome: string;

    @IsNotEmpty()
    @Column()
    idade: number;

    @IsNotEmpty()
    @Column()
    peso: number

    @IsNotEmpty()
    @Column()
    altura:number
 }