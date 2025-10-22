
import { Request, Response } from "express";
import { PrismaMascotaRepository } from "../../infrastructure/repositories/PrismaMascotaRepository";

const repo = new PrismaMascotaRepository();

export const crearMascota = async (req: Request, res: Response) => {
  const body = req.body;
  const mascota = await repo.create(body);
  res.status(201).json(mascota);
};

export const listarMascotas = async (req: Request, res: Response) => {
  const page = Number(req.query.page || 1);
  const pageSize = Number(req.query.pageSize || 10);
  const result = await repo.findAll(page, pageSize);
  res.json(result);
};

export const verMascota = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const mascota = await repo.findById(id);
  if (!mascota) return res.status(404).json({ message: "Mascota no encontrada" });
  res.json(mascota);
};

export const actualizarMascota = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = req.body;
  const updated = await repo.update(id, data);
  res.json(updated);
};

export const eliminarMascota = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  await repo.delete(id);
  res.status(204).send();
};
