import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { z } from "zod";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { inputClass } from "@/components/ui/form-controls";
import { VehicleCard } from "@/components/vehicle-card";
import { fullVehicleName, vehicles } from "@/lib/vehicles";

const inventorySearchSchema = z.object({
  q: z.string().default("").catch(""),
  marca: z.string().default("").catch(""),
  tipo: z.string().default("todos").catch("todos"),
  ordem: z.string().default("recentes").catch("recentes"),
});

type InventorySearch = { q: string; marca: string; tipo: string; ordem: string };

export const Route = createFileRoute("/estoque")({
  validateSearch: inventorySearchSchema,
  head: () => ({
    meta: [
      { title: "Estoque | M Motors Cianorte" },
      { name: "description", content: "Explore os automóveis e motocicletas em destaque na M Motors: RAM, Volkswagen, Porsche, Ducati e BMW." },
      { property: "og:title", content: "Estoque M Motors | Carros e motos especiais" },
      { property: "og:description", content: "Encontre o veículo que combina com você e fale diretamente com a M Motors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InventoryPage,
});

const brands = [...new Set(vehicles.map((vehicle) => vehicle.marca))].sort();

function FilterControls({
  search,
  onChange,
  onClear,
}: {
  search: InventorySearch;
  onChange: (key: keyof InventorySearch, value: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="space-y-7">
      <div>
        <label htmlFor="inventory-search" className="eyebrow">Buscar</label>
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="inventory-search"
            type="search"
            value={search.q}
            onChange={(event) => onChange("q", event.target.value)}
            placeholder="Marca ou modelo"
            className={`${inputClass} pl-11`}
          />
        </div>
      </div>
      <div>
        <span className="eyebrow">Categoria</span>
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-md bg-secondary p-1">
          {[['todos', 'Todos'], ['carro', 'Carros'], ['moto', 'Motos']].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => onChange("tipo", value ?? "todos")}
              aria-pressed={search.tipo === value}
              className={`min-h-10 cursor-pointer rounded-sm px-2 font-display text-[0.6rem] font-medium tracking-[0.08em] uppercase transition-colors ${search.tipo === value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="inventory-brand" className="eyebrow">Marca</label>
        <select id="inventory-brand" value={search.marca} onChange={(event) => onChange("marca", event.target.value)} className={`${inputClass} mt-3 cursor-pointer`}>
          <option value="">Todas as marcas</option>
          {brands.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="inventory-order" className="eyebrow">Ordenar</label>
        <select id="inventory-order" value={search.ordem} onChange={(event) => onChange("ordem", event.target.value)} className={`${inputClass} mt-3 cursor-pointer`}>
          <option value="recentes">Ano mais recente</option>
          <option value="marca">Marca e modelo</option>
        </select>
      </div>
      <Button variant="ghost" size="sm" onClick={onClear} className="w-full">Limpar filtros</Button>
    </div>
  );
}

function InventoryPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/estoque" });
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { q, marca, tipo, ordem } = search;

  const results = useMemo(() => {
    const normalizedQuery = q.trim().toLocaleLowerCase("pt-BR");
    const filtered = vehicles.filter((vehicle) => {
      const matchesText = !normalizedQuery || fullVehicleName(vehicle).toLocaleLowerCase("pt-BR").includes(normalizedQuery);
      const matchesBrand = !marca || vehicle.marca === marca;
      const matchesType = tipo === "todos" || vehicle.tipo === tipo;
      return matchesText && matchesBrand && matchesType;
    });
    return [...filtered].sort((a, b) =>
      ordem === "marca"
        ? fullVehicleName(a).localeCompare(fullVehicleName(b), "pt-BR")
        : (b.ano ?? 0) - (a.ano ?? 0),
    );
  }, [q, marca, tipo, ordem]);

  const update = (key: keyof InventorySearch, value: string) => {
    navigate({ search: (previous) => ({ ...previous, [key]: value }), replace: true });
  };
  const clear = () => navigate({ search: { q: "", marca: "", tipo: "todos", ordem: "recentes" }, replace: true });
  const controls = <FilterControls search={search} onChange={update} onClear={clear} />;

  return (
    <>
      <PageHero
        eyebrow="Vitrine M Motors"
        title="Escolha sem pressa. Converse quando quiser."
        description="Carros e motocicletas selecionados para diferentes formas de dirigir. Use os filtros e abra cada veículo para conhecer mais."
      />
      <section className="container-shell py-10 sm:py-14 lg:py-20">
        <div className="mb-8 flex items-center justify-between gap-4 lg:hidden">
          <p className="text-sm text-muted-foreground" aria-live="polite">{results.length} {results.length === 1 ? "veículo" : "veículos"}</p>
          <Button variant="outline" size="sm" onClick={() => setFiltersOpen(true)} aria-expanded={filtersOpen}>
            <SlidersHorizontal className="size-4" /> Filtrar
          </Button>
        </div>
        <div className="grid gap-10 lg:grid-cols-[240px_1fr] xl:grid-cols-[270px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28">{controls}</div>
          </aside>
          <div>
            <div className="mb-7 hidden items-end justify-between border-b border-border pb-5 lg:flex">
              <div><p className="eyebrow">Disponíveis na vitrine</p><p className="mt-2 text-sm text-muted-foreground" aria-live="polite">{results.length} {results.length === 1 ? "veículo encontrado" : "veículos encontrados"}</p></div>
              <p className="text-xs text-muted-foreground">Sem preços exibidos · atendimento personalizado</p>
            </div>
            {results.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((vehicle, index) => <VehicleCard key={vehicle.slug} vehicle={vehicle} priority={index < 3} />)}
              </div>
            ) : (
              <div className="grid min-h-96 place-items-center border border-dashed border-border bg-card/30 p-8 text-center">
                <div className="max-w-sm">
                  <Search className="mx-auto size-7 text-primary" strokeWidth={1.3} />
                  <h2 className="mt-5 font-display text-2xl font-medium">Nenhum veículo por aqui.</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">Tente remover um filtro ou buscar por outra marca ou modelo.</p>
                  <Button variant="outline" onClick={clear} className="mt-6">Limpar filtros</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {filtersOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button type="button" className="absolute inset-0 cursor-pointer bg-background/80 backdrop-blur-sm" aria-label="Fechar filtros" onClick={() => setFiltersOpen(false)} />
          <aside className="hero-enter absolute top-0 right-0 h-full w-[min(88vw,380px)] overflow-y-auto border-l border-border bg-background p-6 shadow-elegant" role="dialog" aria-modal="true" aria-label="Filtros do estoque">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-display text-lg font-medium tracking-wide uppercase">Filtros</h2>
              <Button variant="ghost" size="icon" onClick={() => setFiltersOpen(false)} aria-label="Fechar filtros"><X className="size-5" /></Button>
            </div>
            {controls}
            <Button className="mt-7 w-full" onClick={() => setFiltersOpen(false)}>Ver {results.length} {results.length === 1 ? "veículo" : "veículos"}</Button>
          </aside>
        </div>
      )}
    </>
  );
}
