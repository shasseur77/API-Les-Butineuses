import { Entity, PrimaryColumn, Column, OneToMany } from "typeorm";
import { Rucher } from "./Rucher";

@Entity("apiculteur")
export class Apiculteur {
  @PrimaryColumn({ name: "num_adherent", type: "int" })
  numAdherent!: number;

  @Column({ name: "nom", type: "varchar", length: 50, nullable: false })
  nom!: string;

  @Column({ name: "prenom", type: "varchar", length: 50, nullable: false })
  prenom!: string;

  @Column({ name: "telephone", type: "varchar", length: 15, nullable: true })
  telephone?: string | null;

  @Column({ name: "date_adhesion", type: "date", nullable: false })
  dateAdhesion!: string;

  @OneToMany(() => Rucher, (rucher) => rucher.responsable)
  ruchers!: Rucher[];
}