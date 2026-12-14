import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Handshake,
  Instagram,
  Landmark,
  MapPin,
  MessageCircle,
  Repeat2,
  ShieldCheck,
} from "lucide-react";

import heroImage from "@/assets/ram-2500-night-edition.webp";
import { buttonVariants } from "@/components/ui/button";
import { FlipGallery } from "@/components/ui/flip-gallery";
import { VehicleCard } from "@/components/vehicle-card";
import { siteConfig, whatsappUrl } from "@/lib/site";
import { fullVehicleName, vehicleImageAlt, vehicles } from "@/lib/vehicles";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "M Motors | Qualidade em silêncio desde 1997" },
      { name: "description", content: "Veículos de alto padrão em Cianorte, PR. Conheça RAM 2500, Amarok Extreme, Porsche 718, Ducati Panigale V4S e BMW S1000RR." },
      { property: "og:title", content: "M Motors | Qualidade em silêncio" },
      { property: "og:description", content: "Uma seleção de automóveis e motocicletas especiais, com atendimento próximo em Cianorte desde 1997." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutoDealer",
          name: siteConfig.name,
          legalName: siteConfig.legalName,
          taxID: siteConfig.cnpj,
          foundingDate: "1997-11-14",
          telephone: "+55 44 99977-3208",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Avenida Paraíba, 1267, Sala 01, Zona 03",
            addressLocality: "Cianorte",
            addressRegion: "PR",
            postalCode: siteConfig.postalCode,
            addressCountry: "BR",
          },
          sameAs: [siteConfig.instagramUrl],
        }),
      },
    ],
  }),
  component: HomePage,
});

const differentials = [
  { icon: ShieldCheck, title: "Procedência", text: "Peça informações do histórico e da documentação antes de decidir." },
  { icon: Handshake, title: "Atendimento direto", text: "Converse com a equipe pelo WhatsApp, sem intermediários e sem burocracia." },
  { icon: Landmark, title: "Financiamento", text: "Envie seu perfil para uma análise e conheça as possibilidades disponíveis." },
  { icon: Repeat2, title: "Seu veículo na troca", text: "Conte os detalhes do seu carro ou moto e agende uma avaliação presencial." },
];

function HomePage() {
  const galleryItems = vehicles.map((vehicle) => ({
    src: vehicle.imageUrl,
    alt: vehicleImageAlt(vehicle),
    title: fullVehicleName(vehicle),
    note: vehicle.carroceria,
  }));

  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4.75rem)] overflow-hidden">
        <img
          src={heroImage}
          alt="RAM 2500 Laramie Night Edition em um ambiente de arquitetura contemporânea — imagem ilustrativa"
          fetchPriority="high"
          className="hero-image-enter absolute inset-0 -z-20 size-full object-cover object-[68%_center]"
        />
        <div className="absolute inset-0 -z-10 hero-shade" />
        <div className="container-shell flex flex-1 flex-col justify-center py-20 sm:py-24">
          <div className="max-w-3xl">
            <div className="hero-enter flex items-center gap-3" style={{ animationDelay: "120ms" }}>
              <span className="h-px w-10 bg-primary" />
              <p className="eyebrow">Cianorte · Paraná</p>
            </div>
            <h1 className="display-title hero-enter mt-7 text-[clamp(3.4rem,8.5vw,8.2rem)] uppercase" style={{ animationDelay: "220ms" }}>
              Qualidade<br /><span className="font-normal text-primary normal-case">em silêncio.</span>
            </h1>
            <p className="hero-enter mt-7 max-w-lg text-base leading-7 text-foreground/70 sm:text-lg" style={{ animationDelay: "340ms" }}>
              Veículos que não precisam de excessos. Uma seleção especial para quem reconhece presença, desempenho e bom gosto.
            </p>
            <div className="hero-enter mt-9 flex flex-col gap-3 min-[420px]:flex-row" style={{ animationDelay: "460ms" }}>
              <Link to="/estoque" className={cn(buttonVariants({ size: "lg" }), "group")}>
                Ver estoque <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href={whatsappUrl("Olá, M Motors! Vim pelo site e gostaria de conhecer os veículos disponíveis.")} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "lg" })}>
                <MessageCircle className="size-4" /> Falar no WhatsApp
              </a>
            </div>
          </div>
          <div className="hero-enter mt-16 flex items-end justify-between gap-6 border-t border-overlay/15 pt-6 sm:mt-auto sm:pt-8" style={{ animationDelay: "620ms" }}>
            <div className="flex gap-8 sm:gap-12">
              <div><p className="font-display text-2xl font-medium text-foreground">1997</p><p className="mt-1 text-[0.62rem] tracking-[0.14em] text-muted-foreground uppercase">Desde</p></div>
              <div><p className="font-display text-2xl font-medium text-foreground">05</p><p className="mt-1 text-[0.62rem] tracking-[0.14em] text-muted-foreground uppercase">Destaques</p></div>
              <div className="hidden sm:block"><p className="font-display text-2xl font-medium text-foreground">Direto</p><p className="mt-1 text-[0.62rem] tracking-[0.14em] text-muted-foreground uppercase">Atendimento</p></div>
            </div>
            <a href="#colecao" aria-label="Ir para a coleção" className="hidden size-11 place-items-center rounded-full border border-overlay/20 text-overlay transition-colors hover:border-primary hover:text-primary sm:grid"><ArrowDown className="size-4" /></a>
          </div>
        </div>
      </section>

      <section id="colecao" className="py-20 sm:py-24 lg:py-32">
        <div className="container-shell scroll-reveal mb-10 flex flex-col gap-6 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">A seleção M Motors</p>
            <h2 className="display-title mt-5 max-w-3xl text-4xl uppercase sm:text-5xl lg:text-6xl">Cinco formas<br />de <span className="text-primary normal-case">sentir.</span></h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">Potência, precisão ou liberdade. Escolha o veículo que combina com o seu próximo capítulo.</p>
        </div>
        <div className="container-shell lg:max-w-none lg:px-0">
          <FlipGallery items={galleryItems} />
        </div>
        <div className="container-shell mt-6 flex items-center justify-between gap-4">
          <p className="text-[0.65rem] leading-5 text-muted-foreground">Fotos ilustrativas. Consulte configuração e disponibilidade.</p>
          <Link to="/estoque" className="flex shrink-0 items-center gap-2 font-display text-[0.65rem] font-semibold tracking-[0.12em] text-primary uppercase">Ver todos <ArrowUpRight className="size-4" /></Link>
        </div>
      </section>

      <section className="border-y border-border bg-card/35">
        <div className="container-shell grid sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map((item, index) => (
            <article key={item.title} className="scroll-reveal border-b border-border py-9 last:border-b-0 sm:border-b-0 sm:p-8 sm:odd:border-r lg:border-r lg:last:border-r-0" style={{ animationDelay: `${index * 60}ms` }}>
              <item.icon className="size-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-6 font-display text-sm font-medium tracking-[0.06em] uppercase">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-shell grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24 lg:py-32">
        <div className="scroll-reveal">
          <p className="eyebrow">Muito além de uma vitrine</p>
          <h2 className="display-title mt-5 text-4xl uppercase sm:text-5xl">Seu próximo veículo começa com uma boa conversa.</h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">Conte o que você procura. Nossa equipe ajuda a entender o veículo, as possibilidades de financiamento e a avaliação do seu usado na troca.</p>
          <Link to="/contato" className={cn(buttonVariants({ variant: "outline" }), "mt-8")}>Como chegar <MapPin className="size-4" /></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <Link to="/financiamento" className="group scroll-reveal flex min-h-56 flex-col justify-between border border-border bg-card p-7 transition-colors hover:border-primary/50">
            <Landmark className="size-6 text-primary" strokeWidth={1.4} />
            <div><p className="eyebrow">Financiamento</p><h3 className="mt-3 font-display text-2xl font-medium">Planeje com clareza.</h3><p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">Faça uma estimativa <ArrowUpRight className="size-4 text-primary transition-transform group-hover:translate-x-1" /></p></div>
          </Link>
          <Link to="/troca" className="group scroll-reveal flex min-h-56 flex-col justify-between border border-border bg-card p-7 transition-colors hover:border-primary/50">
            <Repeat2 className="size-6 text-primary" strokeWidth={1.4} />
            <div><p className="eyebrow">Avaliação de troca</p><h3 className="mt-3 font-display text-2xl font-medium">Seu usado faz parte do plano.</h3><p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">Conte sobre seu veículo <ArrowUpRight className="size-4 text-primary transition-transform group-hover:translate-x-1" /></p></div>
          </Link>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/35">
        <div className="container-shell grid gap-10 py-16 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:py-20">
          <div className="scroll-reveal">
            <p className="eyebrow">Desde 14 de novembro de 1997</p>
            <h2 className="display-title mt-5 text-4xl uppercase sm:text-5xl">Experiência que se mede em confiança.</h2>
          </div>
          <div className="scroll-reveal lg:border-l lg:border-border lg:pl-12">
            <p className="text-base leading-8 text-muted-foreground">A M Motors Quality Car atua em Cianorte com uma proposta simples: aproximar pessoas de veículos especiais por meio de informação clara e atendimento próximo.</p>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-3 text-sm text-foreground transition-colors hover:text-primary"><Instagram className="size-5 text-primary" /> Acompanhe @{siteConfig.instagram} <ArrowUpRight className="size-4" /></a>
          </div>
        </div>
      </section>

      <section className="container-shell py-20 sm:py-24">
        <div className="scroll-reveal mb-10 flex items-end justify-between gap-6">
          <div><p className="eyebrow">Escolha o seu</p><h2 className="display-title mt-4 text-3xl uppercase sm:text-4xl">Destaques da vitrine</h2></div>
          <Link to="/estoque" className="hidden items-center gap-2 text-xs text-primary sm:flex">Ver estoque completo <ArrowRight className="size-4" /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {vehicles.slice(0, 3).map((vehicle) => <VehicleCard key={vehicle.slug} vehicle={vehicle} />)}
        </div>
        <Link to="/estoque" className={cn(buttonVariants({ variant: "outline" }), "mt-6 w-full sm:hidden")}>Ver estoque completo <ArrowRight className="size-4" /></Link>
      </section>
    </>
  );
}
