// components/PigCard.tsx

import Link from 'next/link';
import type { Pig, PigStatus } from '@/lib/types/pig';
import { formatCRC } from '@/lib/format';

// --- Iconos para los Badges (componentes internos) ---
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>;
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>;
const SoldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2H10z" clipRule="evenodd" /></svg>;
const MaleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>;
const FemaleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg>;


// --- Interfaz de datos del cerdito (más completa) ---
interface PigWithDetails extends Pig {
  images?: string[];
  sex?: 'macho' | 'hembra' | string;
}

// --- Funciones de ayuda para formatear datos ---
const displayAge = (ageMonths?: number): string | null => {
  if (typeof ageMonths !== 'number') return null;
  if (ageMonths <= 0) return "Recién nacido";
  if (ageMonths === 1) return "1 mes";
  if (ageMonths < 12) return `${ageMonths} meses`;
  const years = Math.floor(ageMonths / 12);
  const rest = ageMonths % 12;
  return rest ? `${years}a ${rest}m` : `${years} años`;
};

// --- Componente principal de la tarjeta ---
export default function PigCard({ pig }: { pig: PigWithDetails }) {
  const imageUrl = pig.images && pig.images.length > 0 ? pig.images[0] : null;
  const age = displayAge(pig.ageMonths);
  const sex = pig.sex;

  // Componente interno para el badge de estado
  const StatusBadge = () => {
    switch (pig.status) {
      case 'vendido':
        return <div className="badge bg-gray-700/80 text-white"><SoldIcon /> Vendido</div>;
      case 'reservado':
        return <div className="badge bg-yellow-600/80 text-white"><ClockIcon /> Reservado</div>;
      default:
        return <div className="badge bg-green-600/80 text-white"><CheckIcon /> Disponible</div>;
    }
  };

  return (
    <Link href={`/adopciones/${pig.id}`} className="block group">
      <style jsx>{`
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          /* --- AJUSTE DE TAMAÑO --- */
          padding: 3px 7px;
          font-size: 10px; /* Un poco más pequeño */
          font-weight: 600;
          border-radius: 9999px;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
      `}</style>
      <article className="card overflow-hidden h-full flex flex-col shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-1">
        <div className="relative">
          <div className="aspect-[4/3] bg-amber-100 flex items-center justify-center">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={pig.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <span className="text-5xl">🐷</span>
            )}
          </div>
          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
            <StatusBadge />
            {sex === 'macho' && <div className="badge bg-blue-500/80 text-white"><MaleIcon /> Macho</div>}
            {sex === 'hembra' && <div className="badge bg-pink-500/80 text-white"><FemaleIcon /> Hembra</div>}
            {age && <div className="badge bg-gray-900/60 text-white"><CalendarIcon /> {age}</div>}
          </div>
        </div>

        <div className="p-4 flex-grow flex flex-col bg-white">
          <h3 className="text-lg font-bold text-gray-800">{pig.name}</h3>
          <p className="text-base font-semibold text-[#8B5E34]">{formatCRC(pig.priceCRC)}</p>
          <p className="text-sm text-gray-500 mt-2 line-clamp-2 flex-grow">
            {pig.description || 'Este cerdito aún no tiene descripción.'}
          </p>
          <div className="mt-4">
            <span className="font-semibold text-pink-600 group-hover:underline">
              Ver detalles →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}