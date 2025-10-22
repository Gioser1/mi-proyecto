
import { IRazaRepository } from "../../domain/repositories/IRazaRepository";
import { Raza } from "../../domain/entities/Raza";
import { prisma } from "../db/prismaClient";

export class PrismaRazaRepository implements IRazaRepository {
  async create(raza: Raza): Promise<Raza> {
    return prisma.raza.create({ data: raza }) as any;
  }
  async findAll(): Promise<Raza[]> {
    return prisma.raza.findMany() as any;
  }
  async findById(id: number): Promise<Raza | null> {
    return prisma.raza.findUnique({ where: { id } }) as any;
  }
}
