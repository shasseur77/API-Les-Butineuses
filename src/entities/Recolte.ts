import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Ruche } from "./Ruche";
import { Variete } from "./Variete";

@Entity("recolte")
export class Recolte {
  @PrimaryColumn({ name: "num_recolte", type: "int" })
  numRecolte!: number;

  @Column({ name: "date_recolte", type: "date", nullable: false })
  dateRecolte!: string;

  @Column({
    name: "poids_kg",
    type: "decimal",
    precision: 6,
    scale: 2,
    nullable: false,
  })
  poidsKg!: number;

  @Column({ name: "num_ruche", type: "int", nullable: false })
  numRuche!: number;

  @Column({ name: "code_variete", type: "varchar", length: 5, nullable: false })
  codeVariete!: string;

  @ManyToOne(() => Ruche, (ruche) => ruche.recoltes, { nullable: false })
  @JoinColumn({ name: "num_ruche" })
  ruche!: Ruche;

  @ManyToOne(() => Variete, (variete) => variete.recoltes, { nullable: false })
  @JoinColumn({ name: "code_variete" })
  variete!: Variete;
}