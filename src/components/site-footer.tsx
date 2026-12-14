import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, MapPin, MessageCircle } from "lucide-react";

import { Brand } from "@/components/brand";
import { siteConfig, whatsappUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container-shell grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr] lg:gap-10 lg:py-20">
        <div>
          <Brand />
          <p className="mt-6 max-w-xs text-sm leading-7 text-muted-foreground">
            Automóveis e motocicletas de alto padrão, com atendimento próximo em Cianorte e região.
          </p>
          <p className="mt-5 font-display text-[0.62rem] tracking-[0.18em] text-primary uppercase">
            Qualidade em silêncio. Desde 1997.
          </p>
        </div>
        <div>
          <h2 className="eyebrow">Navegue</h2>
          <div className="mt-5 flex flex-col items-start gap-3 text-sm text-muted-foreground">
            <Link className="transition-colors hover:text-primary" to="/estoque">Estoque</Link>
            <Link className="transition-colors hover:text-primary" to="/financiamento">Financiamento</Link>
            <Link className="transition-colors hover:text-primary" to="/troca">Avaliação de troca</Link>
            <Link className="transition-colors hover:text-primary" to="/privacidade">Privacidade</Link>
          </div>
        </div>
        <div>
          <h2 className="eyebrow">Encontre-nos</h2>
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex gap-3 text-sm leading-6 text-muted-foreground transition-colors hover:text-foreground"
          >
            <MapPin className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{siteConfig.address}<br />CEP {siteConfig.postalCode}</span>
          </a>
        </div>
        <div>
          <h2 className="eyebrow">Converse</h2>
          <div className="mt-5 space-y-4 text-sm">
            <a
              href={whatsappUrl("Olá, M Motors! Vim pelo site e gostaria de atendimento.")}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-foreground transition-colors hover:text-primary"
            >
              <MessageCircle className="size-4 text-primary" /> {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
            >
              <Instagram className="size-4 text-primary" /> @{siteConfig.instagram}
              <ArrowUpRight className="size-3" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-shell flex flex-col gap-2 py-6 text-[0.68rem] leading-5 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.legalName} · CNPJ {siteConfig.cnpj}</p>
          <p>Imagens ilustrativas. Consulte disponibilidade e especificações.</p>
        </div>
      </div>
    </footer>
  );
}
