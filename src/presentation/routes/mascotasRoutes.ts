
import { Router } from "express";
import { crearMascota, listarMascotas, verMascota, actualizarMascota, eliminarMascota } from "../controllers/mascotasController";

const router = Router();

router.post("/", crearMascota);
router.get("/", listarMascotas);
router.get("/:id", verMascota);
router.put("/:id", actualizarMascota);
router.delete("/:id", eliminarMascota);

export default router;
