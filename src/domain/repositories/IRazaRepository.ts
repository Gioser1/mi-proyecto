
import { Raza } from "../entities/Raza";

export interface IRazaRepository {
  create(raza: Raza): Promise<Raza>;
  findAll(): Promise<Raza[]>;
  findById(id: number): Promise<Raza | null>;
}
