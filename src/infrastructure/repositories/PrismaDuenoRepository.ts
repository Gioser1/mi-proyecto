
import { IDuenoRepository } from "../../domain/repositories/IDuenoRepository";
import { Dueno } from "../../domain/entities/Dueno";
import { prisma } from "../db/prismaClient";

export class PrismaDuenoRepository implements IDuenoRepository {
  async create(dueno: Dueno): Promise<Dueno> {
    return prisma.dueno.create({ data: dueno }) as any;
  }
  async findAll(): Promise<Dueno[]> {
    return prisma.dueno.findMany() as any;
  }
  async findById(id: number): Promise<Dueno | null> {
    return prisma.dueno.findUnique({ where: { id } }) as any;
  }
}
