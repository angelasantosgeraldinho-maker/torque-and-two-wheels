import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import type { FormEvent } from "react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { ConsentField, Field, inputClass } from "@/components/ui/form-controls";
import { siteConfig, whatsappUrl } from "@/lib/site";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato e localização | M Motors Cianorte" },
      { name: "description", content: "Fale com a M Motors pelo WhatsApp (44) 99977-3208 ou visite a Avenida Paraíba, 1267, Sala 01, Zona 03, Cianorte/PR." },
      { property: "og:title", content: "Fale com a M Motors em Cianorte" },
      { property: "og:description", content: "Atendimento pelo WhatsApp, Instagram e endereço completo da M Motors Quality Car." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Olá, M Motors! Vim pelo site e gostaria de atendimento.",
      "",
      `Nome: ${form.get("nome")}`,
      `Meu WhatsApp: ${form.get("whatsapp")}`,
      `Mensagem: ${form.get("mensagem")}`,
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHero eyebrow="Contato" title="Uma boa escolha começa por aqui." description="Fale diretamente com a M Motors, tire dúvidas sobre a vitrine ou venha nos visitar em Cianorte." />
      <section className="container-shell py-14 sm:py-20">
        <div className="grid gap-5 md:grid-cols-3">
          <a href={whatsappUrl("Olá, M Motors! Gostaria de atendimento.")} target="_blank" rel="noreferrer" className="group border border-border bg-card p-7 transition-colors hover:border-primary/50">
            <MessageCircle className="size-5 text-primary" /><p className="eyebrow mt-7">WhatsApp e telefone</p><h2 className="mt-3 font-display text-xl font-medium">{siteConfig.phoneDisplay}</h2><span className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">Iniciar conversa <ArrowUpRight className="size-4 text-primary" /></span>
          </a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="group border border-border bg-card p-7 transition-colors hover:border-primary/50">
            <Instagram className="size-5 text-primary" /><p className="eyebrow mt-7">Instagram</p><h2 className="mt-3 font-display text-xl font-medium">@{siteConfig.instagram}</h2><span className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">Ver perfil <ArrowUpRight className="size-4 text-primary" /></span>
          </a>
          <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer" className="group border border-border bg-card p-7 transition-colors hover:border-primary/50">
            <MapPin className="size-5 text-primary" /><p className="eyebrow mt-7">Como chegar</p><h2 className="mt-3 font-display text-xl leading-7 font-medium">Zona 03, Cianorte/PR</h2><span className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">Abrir no mapa <ArrowUpRight className="size-4 text-primary" /></span>
          </a>
        </div>

        <div className="mt-14 grid overflow-hidden border border-border lg:grid-cols-2">
          <div className="min-h-80 bg-muted lg:min-h-[540px]">
            <iframe title="Mapa da M Motors em Cianorte" src={siteConfig.mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full min-h-80 border-0 grayscale-[0.35] lg:min-h-[540px]" allowFullScreen />
          </div>
          <div className="flex flex-col justify-center bg-card p-7 sm:p-10 lg:p-12">
            <p className="eyebrow">M Motors Quality Car</p>
            <h2 className="display-title mt-5 text-3xl uppercase">Venha conhecer de perto.</h2>
            <div className="mt-8 space-y-6 text-sm leading-7">
              <div className="flex gap-4"><MapPin className="mt-1 size-5 shrink-0 text-primary" /><p className="text-muted-foreground">{siteConfig.address}<br />CEP {siteConfig.postalCode}</p></div>
              <div className="flex gap-4"><Phone className="mt-1 size-5 shrink-0 text-primary" /><p className="text-muted-foreground">{siteConfig.phoneDisplay}</p></div>
              <div className="flex gap-4"><Clock className="mt-1 size-5 shrink-0 text-primary" /><p className="text-muted-foreground">{siteConfig.openingHours || "Consulte os horários de atendimento pelo WhatsApp antes de visitar."}</p></div>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-border px-5 font-display text-[0.68rem] font-semibold tracking-widest uppercase transition-colors hover:border-primary">Como chegar <ArrowUpRight className="size-4" /></a>
              <a href={whatsappUrl("Olá, M Motors! Gostaria de confirmar o horário de atendimento.")} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-5 font-display text-[0.68rem] font-semibold tracking-widest text-primary-foreground uppercase">Chamar no WhatsApp <MessageCircle className="size-4" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/25">
        <div className="container-shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div><p className="eyebrow">Deixe sua mensagem</p><h2 className="display-title mt-5 text-3xl uppercase">O que você procura?</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">Preencha e continue a conversa no WhatsApp. Nenhum dado é salvo pelo site.</p></div>
          <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
            <Field id="contact-name" label="Seu nome"><input id="contact-name" name="nome" autoComplete="name" required className={inputClass} /></Field>
            <Field id="contact-phone" label="Seu WhatsApp"><input id="contact-phone" name="whatsapp" type="tel" autoComplete="tel" required className={inputClass} placeholder="(44) 99999-9999" /></Field>
            <div className="sm:col-span-2"><Field id="contact-message" label="Mensagem"><textarea id="contact-message" name="mensagem" required rows={5} className={`${inputClass} resize-y py-3`} placeholder="Conte qual veículo chamou sua atenção ou o que você procura." /></Field></div>
            <div className="sm:col-span-2"><ConsentField id="contact-consent" /></div>
            <Button type="submit" size="lg" className="sm:col-span-2"><MessageCircle className="size-5" /> Enviar pelo WhatsApp <ArrowUpRight className="size-4" /></Button>
          </form>
        </div>
      </section>
    </>
  );
}
