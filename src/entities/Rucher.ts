import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from "typeorm";
import { Apiculteur } from "./Apiculteur";
import { Emplacement } from "./Emplacement";
export type TypeEmplacementRucher = "forêt" | "lande" | "littoral" | "verger";

@Entity("rucher")
export class Rucher {
  @PrimaryColumn({ name: "code_rucher", type: "varchar", length: 10 })
  codeRucher!: string;

  @Column({ name: "nom_rucher", type: "varchar", length: 50, nullable: false })
  nomRucher!: string;

  @Column({ name: "commune", type: "varchar", length: 50, nullable: false })
  commune!: string;

  @Column({
    name: "type_emplacement",
    type: "varchar",
    length: 10,
    nullable: false,
  })
  typeEmplacement!: TypeEmplacementRucher;

  @Column({ name: "num_adherent", type: "int", nullable: false })
  numAdherent!: number;

  @ManyToOne(() => Apiculteur, (apiculteur) => apiculteur.ruchers, {
    nullable: false,
  })
  @JoinColumn({ name: "num_adherent" })
  responsable!: Apiculteur;

  @OneToMany(() => Emplacement, (emplacement) => emplacement.rucher)
  emplacements!: Emplacement[];
}