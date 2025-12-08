import { IsNotEmpty, IsNumber } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'tb_usuarios'})
 export class Usuario{
    @PrimaryGeneratedColumn()
    id:number;
    
    @IsNotEmpty()
    @Column({length:100,nullable:false})
    nome: string;

    @IsNotEmpty()
    @IsNumber()
    @Column()
    idade: number;

    @IsNotEmpty()
    @IsNumber()
    @Column({type:'decimal',precision:5, scale:2})
    peso: number

    @IsNotEmpty()
    @IsNumber()
    @Column({type:'decimal',precision:3,scale:2})
    altura:number
 }