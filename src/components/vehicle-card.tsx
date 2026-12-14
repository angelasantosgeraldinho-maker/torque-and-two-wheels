import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { fullVehicleName, vehicleImageAlt, type Vehicle } from "@/lib/vehicles";

export function VehicleCard({ vehicle, priority = false }: { vehicle: Vehicle; priority?: boolean }) {
  const name = fullVehicleName(vehicle);

  return (
    <article className="group overflow-hidden border border-border bg-card transition-colors duration-500 hover:border-primary/45">
      <Link
        to="/estoque/$slug"
        params={{ slug: vehicle.slug }}
        className="block"
        aria-label={`Ver detalhes de ${name}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={vehicle.imageUrl}
            alt={vehicleImageAlt(vehicle)}
            loading={priority ? "eager" : "lazy"}
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div className="absolute inset-0 image-shade opacity-50" />
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-background/75 px-3 py-2 text-[0.58rem] tracking-[0.14em] text-foreground uppercase backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-success" />
            Disponível
          </div>
          <span className="absolute right-4 bottom-4 rounded-sm bg-background/70 px-2 py-1 text-[0.55rem] tracking-wide text-muted-foreground backdrop-blur-sm">
            Imagem ilustrativa
          </span>
        </div>
        <div className="p-5 sm:p-6">
          <p className="eyebrow">{vehicle.marca}</p>
          <h3 className="mt-3 font-display text-xl leading-tight font-medium tracking-[-0.025em] text-foreground">
            {vehicle.modelo}
            {vehicle.versao && <span className="mt-1 block text-sm font-normal tracking-normal text-muted-foreground">{vehicle.versao}</span>}
          </h3>
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <p className="text-xs tracking-wide text-muted-foreground">
              {vehicle.carroceria}{vehicle.ano ? ` · ${vehicle.ano}` : ""}
            </p>
            <span className="flex items-center gap-2 font-display text-[0.62rem] font-semibold tracking-[0.12em] text-primary uppercase">
              Detalhes <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
