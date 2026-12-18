import { Entity, PrimaryColumn, Column, OneToMany } from "typeorm";
import { Recolte } from "./Recolte";
import { Vente } from "./Vente";
export type CouleurVariete = "clair" | "ambré" | "foncé";

@Entity("variete")
export class Variete {
  @PrimaryColumn({ name: "code_variete", type: "varchar", length: 5 })
  codeVariete!: string;

  @Column({ name: "libelle", type: "varchar", length: 30, nullable: false })
  libelle!: string;

  @Column({ name: "couleur", type: "varchar", length: 10, nullable: true })
  couleur?: CouleurVariete | null;

  @OneToMany(() => Recolte, (recolte) => recolte.variete)
  recoltes!: Recolte[];

  @OneToMany(() => Vente, (vente) => vente.variete)
  ventes!: Vente[];
}