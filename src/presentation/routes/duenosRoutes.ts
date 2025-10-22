
import { Router } from "express";
import { crearDueno, listarDuenos } from "../controllers/duenosController";

const router = Router();

router.post("/", crearDueno);
router.get("/", listarDuenos);

export default router;
