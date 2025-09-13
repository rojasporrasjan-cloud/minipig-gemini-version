// lib/types/pig.ts
import { Timestamp } from "firebase/firestore";

export type PigStatus = 'disponible' | 'reservado' | 'vendido';
export type PigVisibility = 'public' | 'private';
export type PigSex = 'macho' | 'hembra';

export type Pig = {
  id?: string;
  name: string;
  ageMonths: number;
  priceCRC: number;
  status: PigStatus;
  visibility: PigVisibility;
  sex: PigSex;
  
  // Campos opcionales
  description?: string;
  images?: string[]; // Almacenará las URLs de las imágenes
  
  // Marcas de tiempo
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
};