
import { Mascota } from "../entities/Mascota";

export interface IMascotaRepository {
  create(mascota: Mascota): Promise<Mascota>;
  findById(id: number): Promise<Mascota | null>;
  findAll(page?: number, pageSize?: number): Promise<{ items: Mascota[]; total: number }>;
  update(id: number, data: Partial<Mascota>): Promise<Mascota>;
  delete(id: number): Promise<void>;
}
