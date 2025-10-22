
import "reflect-metadata";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import mascotasRoutes from "./presentation/routes/mascotasRoutes";
import duenosRoutes from "./presentation/routes/duenosRoutes";
import razasRoutes from "./presentation/routes/razasRoutes";

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/mascotas", mascotasRoutes);
app.use("/duenos", duenosRoutes);
app.use("/razas", razasRoutes);

app.use((err:any, req:any, res:any, next:any) => {
  console.error(err);
  res.status(500).json({ message: err.message || "Error interno del servidor" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
