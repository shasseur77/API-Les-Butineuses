import { Entity, PrimaryColumn, Column, OneToMany } from "typeorm";
import { Vente } from "./Vente";

@Entity("marche")
export class Marche {
  @PrimaryColumn({ name: "num_marche", type: "int" })
  numMarche!: number;

  @Column({
    name: "commune_marche",
    type: "varchar",
    length: 50,
    nullable: false,
  })
  communeMarche!: string;

  @Column({ name: "date_marche", type: "date", nullable: false })
  dateMarche!: string;

  @OneToMany(() => Vente, (vente) => vente.marche)
  ventes!: Vente[];
}