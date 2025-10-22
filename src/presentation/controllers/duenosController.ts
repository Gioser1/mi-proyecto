
import { Request, Response } from "express";
import { PrismaDuenoRepository } from "../../infrastructure/repositories/PrismaDuenoRepository";

const repo = new PrismaDuenoRepository();

export const crearDueno = async (req: Request, res: Response) => {
  const dueno = await repo.create(req.body);
  res.status(201).json(dueno);
};

export const listarDuenos = async (req: Request, res: Response) => {
  const duenos = await repo.findAll();
  res.json(duenos);
};
