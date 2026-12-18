import { Entity, PrimaryColumn, Column, OneToMany } from "typeorm";
import { Vente } from "./Vente";

@Entity("format_pot")
export class FormatPot {
  @PrimaryColumn({ name: "code_format", type: "varchar", length: 5 })
  codeFormat!: string;

  @Column({ name: "contenance_g", type: "int", nullable: false })
  contenanceG!: number;

  @OneToMany(() => Vente, (vente) => vente.formatPot)
  ventes!: Vente[];
}