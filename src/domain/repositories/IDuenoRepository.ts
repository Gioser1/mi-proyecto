
import { Dueno } from "../entities/Dueno";

export interface IDuenoRepository {
  create(dueno: Dueno): Promise<Dueno>;
  findAll(): Promise<Dueno[]>;
  findById(id: number): Promise<Dueno | null>;
}
