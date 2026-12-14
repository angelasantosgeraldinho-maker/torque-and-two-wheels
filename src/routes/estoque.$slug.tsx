import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Expand, Landmark, MessageCircle, Repeat2, Share2, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { VehicleCard } from "@/components/vehicle-card";
import { siteConfig, vehicleInterestMessage, whatsappUrl } from "@/lib/site";
import { fullVehicleName, getVehicle, vehicleImageAlt, vehicles } from "@/lib/vehicles";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/estoque/$slug")({
  loader: ({ params }) => {
    const vehicle = getVehicle(params.slug);
    if (!vehicle) throw notFound();
    return { vehicle };
  },
  head: ({ loaderData }) => {
    const name = loaderData ? fullVehicleName(loaderData.vehicle) : "Veículo indisponível";
    const description = loaderData?.vehicle.descricao ?? "Consulte a disponibilidade deste veículo na M Motors.";
    return {
      meta: [
        { title: `${name} | M Motors Cianorte` },
        { name: "description", content: description },
        { property: "og:title", content: `${name} | M Motors` },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: loaderData
        ? [{
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Vehicle",
              name,
              brand: { "@type": "Brand", name: loaderData.vehicle.marca },
              model: loaderData.vehicle.modelo,
              vehicleConfiguration: loaderData.vehicle.versao ?? undefined,
              bodyType: loaderData.vehicle.carroceria,
              productionDate: loaderData.vehicle.ano ?? undefined,
              seller: { "@type": "AutoDealer", name: siteConfig.name, telephone: "+55 44 99977-3208" },
            }),
          }]
        : [],
    };
  },
  component: VehiclePage,
});

function VehiclePage() {
  const { vehicle } = Route.useLoaderData();
  const name = fullVehicleName(vehicle);
  const [zoomed, setZoomed] = useState(false);
  const [shared, setShared] = useState(false);
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => setPageUrl(window.location.href), []);
  useEffect(() => {
    if (!zoomed) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setZoomed(false); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [zoomed]);

  const interestMessage = `${vehicleInterestMessage(name)}${pageUrl ? `\n\nVeículo: ${pageUrl}` : ""}`;
  const similar = vehicles.filter((item) => item.slug !== vehicle.slug && item.tipo === vehicle.tipo).slice(0, 2);
  const specifications = [
    { label: "Marca", value: vehicle.marca },
    { label: "Modelo", value: vehicle.modelo },
    { label: "Versão", value: vehicle.versao },
    { label: "Categoria", value: vehicle.carroceria },
    { label: "Ano", value: vehicle.ano },
    { label: "Quilometragem", value: vehicle.km === null ? null : `${vehicle.km.toLocaleString("pt-BR")} km` },
    { label: "Motor", value: vehicle.motor },
    { label: "Câmbio", value: vehicle.cambio },
    { label: "Combustível", value: vehicle.combustivel },
    { label: "Cor", value: vehicle.cor },
    { label: "Final da placa", value: vehicle.finalPlaca },
  ].filter((item): item is { label: string; value: string | number } => item.value !== null && item.value !== "");

  const share = async () => {
    const data = { title: `${name} | M Motors`, text: `Veja ${name} na M Motors`, url: window.location.href };
    if (navigator.share) await navigator.share(data);
    else await navigator.clipboard.writeText(window.location.href);
    setShared(true);
    window.setTimeout(() => setShared(false), 2500);
  };

  return (
    <>
      <div className="container-shell py-5 pb-24 lg:pb-5">
        <Link to="/estoque" className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary"><ArrowLeft className="size-4" /> Voltar ao estoque</Link>
      </div>
      <section className="container-shell grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12 xl:gap-20">
        <div>
          <button type="button" onClick={() => setZoomed(true)} className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-muted text-left sm:aspect-[16/10]" aria-label={`Ampliar foto de ${name}`}>
            <img src={vehicle.imageUrl} alt={vehicleImageAlt(vehicle)} className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            <span className="absolute right-4 bottom-4 flex items-center gap-2 bg-background/75 px-3 py-2 text-[0.6rem] tracking-widest text-foreground uppercase backdrop-blur-md"><Expand className="size-4" /> Ampliar</span>
            <span className="absolute bottom-4 left-4 text-[0.58rem] tracking-wide text-overlay/70">Imagem ilustrativa</span>
          </button>
          <div className="mt-8 hidden border-t border-border pt-7 lg:block">
            <p className="eyebrow">Sobre este veículo</p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">{vehicle.descricao}</p>
          </div>
        </div>
        <div className="lg:pt-3">
          <div className="flex items-center gap-2 text-[0.62rem] tracking-[0.15em] text-success uppercase"><span className="size-1.5 rounded-full bg-success" /> Disponível</div>
          <p className="eyebrow mt-7">{vehicle.marca}</p>
          <h1 className="display-title mt-3 text-4xl uppercase sm:text-5xl lg:text-4xl xl:text-5xl">{vehicle.modelo}</h1>
          {vehicle.versao && <p className="mt-3 text-lg leading-7 text-muted-foreground">{vehicle.versao}</p>}
          <p className="mt-6 text-base leading-8 text-muted-foreground lg:hidden">{vehicle.descricao}</p>

          <div className="mt-8 border-y border-border">
            {specifications.map((specification) => (
              <div key={specification.label} className="flex items-center justify-between gap-6 border-b border-border py-4 last:border-b-0">
                <span className="text-xs text-muted-foreground">{specification.label}</span>
                <span className="text-right text-sm font-medium text-foreground">{specification.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-7 bg-secondary/60 p-5">
            <p className="text-sm font-medium text-foreground">Quer a ficha completa?</p>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">Consulte ano, quilometragem, motor, câmbio, cor, opcionais e fotos reais diretamente com nossa equipe.</p>
          </div>

          <a href={whatsappUrl(interestMessage)} target="_blank" rel="noreferrer" className={cn(buttonVariants({ size: "lg" }), "mt-7 hidden w-full lg:inline-flex")}>
            <MessageCircle className="size-5" /> Tenho interesse
          </a>
          <Button variant="outline" size="lg" onClick={share} className="mt-3 hidden w-full lg:inline-flex">
            {shared ? <Check className="size-4" /> : <Share2 className="size-4" />} {shared ? "Link copiado" : "Compartilhar"}
          </Button>
          <div className="mt-7 hidden grid-cols-2 gap-3 lg:grid">
            <Link to="/financiamento" className="border border-border p-4 transition-colors hover:border-primary/50"><Landmark className="size-4 text-primary" /><span className="mt-3 block text-xs leading-5 text-muted-foreground">Simular financiamento</span></Link>
            <Link to="/troca" className="border border-border p-4 transition-colors hover:border-primary/50"><Repeat2 className="size-4 text-primary" /><span className="mt-3 block text-xs leading-5 text-muted-foreground">Avaliar meu veículo</span></Link>
          </div>
        </div>
      </section>

      <section className="container-shell mt-16 border-t border-border py-14 sm:mt-24 sm:py-20">
        <p className="eyebrow">Continue explorando</p>
        <h2 className="display-title mt-4 text-3xl uppercase">Você também pode gostar</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:max-w-[66%]">
          {similar.map((item) => <VehicleCard key={item.slug} vehicle={item} />)}
        </div>
      </section>

      <div className="fixed right-0 bottom-0 left-0 z-50 flex gap-2 border-t border-border bg-background/95 p-3 backdrop-blur-xl lg:hidden">
        <a href={whatsappUrl(interestMessage)} target="_blank" rel="noreferrer" className={cn(buttonVariants(), "flex-1")}><MessageCircle className="size-4" /> Tenho interesse</a>
        <Button variant="outline" size="icon" onClick={share} aria-label="Compartilhar veículo">{shared ? <Check className="size-4" /> : <Share2 className="size-4" />}</Button>
      </div>

      {zoomed && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-background/95 p-4 backdrop-blur-lg" role="dialog" aria-modal="true" aria-label={`Foto ampliada de ${name}`}>
          <Button variant="ghost" size="icon" onClick={() => setZoomed(false)} className="absolute top-5 right-5" aria-label="Fechar foto ampliada"><X className="size-6" /></Button>
          <img src={vehicle.imageUrl} alt={vehicleImageAlt(vehicle)} className="hero-enter max-h-[90svh] max-w-full object-contain" />
        </div>
      )}
    </>
  );
}
