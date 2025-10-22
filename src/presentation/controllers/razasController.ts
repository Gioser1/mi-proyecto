
import { Request, Response } from "express";
import { PrismaRazaRepository } from "../../infrastructure/repositories/PrismaRazaRepository";

const repo = new PrismaRazaRepository();

export const crearRaza = async (req: Request, res: Response) => {
  const raza = await repo.create(req.body);
  res.status(201).json(raza);
};

export const listarRazas = async (req: Request, res: Response) => {
  const razas = await repo.findAll();
  res.json(razas);
};
