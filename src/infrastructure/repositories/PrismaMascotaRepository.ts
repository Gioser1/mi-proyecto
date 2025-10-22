
import { IMascotaRepository } from "../../domain/repositories/IMascotaRepository";
import { Mascota } from "../../domain/entities/Mascota";
import { prisma } from "../db/prismaClient";

export class PrismaMascotaRepository implements IMascotaRepository {
  async create(mascota: Mascota): Promise<Mascota> {
    const created = await prisma.mascota.create({
      data: {
        nombre: mascota.nombre,
        fechaNacimiento: mascota.fechaNacimiento ? new Date(mascota.fechaNacimiento) : undefined,
        sexo: mascota.sexo,
        peso: mascota.peso,
        duenoId: mascota.duenoId,
        razaId: mascota.razaId
      }
    });
    return created as any;
  }

  async findById(id: number): Promise<Mascota | null> {
    return prisma.mascota.findUnique({ where: { id } }) as any;
  }

  async findAll(page = 1, pageSize = 10) {
    const skip = (page - 1) * pageSize;
    const [items, total] = await Promise.all([
      prisma.mascota.findMany({ skip, take: pageSize }),
      prisma.mascota.count()
    ]);
    return { items: items as any, total };
  }

  async update(id: number, data: Partial<Mascota>) {
    return prisma.mascota.update({ where: { id }, data }) as any;
  }

  async delete(id: number) {
    await prisma.mascota.delete({ where: { id } });
  }
}
