import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Marche } from "./Marche";
import { Variete } from "./Variete";
import { FormatPot } from "./FormatPot";

@Entity("vente")
export class Vente {
  @PrimaryColumn({ name: "num_marche", type: "int" })
  numMarche!: number;

  @PrimaryColumn({ name: "code_variete", type: "varchar", length: 5 })
  codeVariete!: string;

  @PrimaryColumn({ name: "code_format", type: "varchar", length: 5 })
  codeFormat!: string;

  @Column({ name: "quantite", type: "int", nullable: false })
  quantite!: number;

  @Column({
    name: "prix_unitaire",
    type: "decimal",
    precision: 5,
    scale: 2,
    nullable: false,
  })
  prixUnitaire!: number;

  @ManyToOne(() => Marche, (marche) => marche.ventes, { nullable: false })
  @JoinColumn({ name: "num_marche" })
  marche!: Marche;

  @ManyToOne(() => Variete, (variete) => variete.ventes, { nullable: false })
  @JoinColumn({ name: "code_variete" })
  variete!: Variete;

  @ManyToOne(() => FormatPot, (formatPot) => formatPot.ventes, {
    nullable: false,
  })
  @JoinColumn({ name: "code_format" })
  formatPot!: FormatPot;
}