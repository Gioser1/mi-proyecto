
export type Mascota = {
  id?: number;
  nombre: string;
  fechaNacimiento?: string;
  sexo?: "M" | "F";
  peso?: number;
  duenoId: number;
  razaId: number;
  createdAt?: string;
  updatedAt?: string;
};
