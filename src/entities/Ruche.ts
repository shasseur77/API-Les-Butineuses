import { Entity, PrimaryColumn, Column, OneToMany } from "typeorm";
import { Visite } from "./Visite";
import { Recolte } from "./Recolte";
import { Emplacement } from "./Emplacement";
export type ModeleRuche = "Dadant" | "Langstroth" | "Warré";

@Entity("ruche")
export class Ruche {
  @PrimaryColumn({ name: "num_ruche", type: "int" })
  numRuche!: number;

  @Column({ name: "modele", type: "varchar", length: 15, nullable: false })
  modele!: ModeleRuche;

  @Column({ name: "date_installation", type: "date", nullable: false })
  dateInstallation!: string;

  @Column({ name: "annee_reine", type: "smallint", nullable: true })
  anneeReine?: number | null;

  @OneToMany(() => Visite, (visite) => visite.ruche)
  visites!: Visite[];

  @OneToMany(() => Recolte, (recolte) => recolte.ruche)
  recoltes!: Recolte[];

  @OneToMany(() => Emplacement, (emplacement) => emplacement.ruche)
  emplacements!: Emplacement[];
}