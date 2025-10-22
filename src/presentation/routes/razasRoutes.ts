
import { Router } from "express";
import { crearRaza, listarRazas } from "../controllers/razasController";

const router = Router();

router.post("/", crearRaza);
router.get("/", listarRazas);

export default router;
