import { Link } from "@tanstack/react-router";
import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Brand } from "@/components/brand";
import { Button, buttonVariants } from "@/components/ui/button";
import { siteConfig, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const navigation = [
  { to: "/", label: "Início" },
  { to: "/estoque", label: "Estoque" },
  { to: "/financiamento", label: "Financiamento" },
  { to: "/troca", label: "Avalie sua troca" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="container-shell flex h-[4.75rem] items-center justify-between gap-6">
        <Brand />
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-primary" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className="py-3 font-display text-[0.64rem] font-medium tracking-[0.13em] uppercase transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl("Olá, M Motors! Gostaria de atendimento.")}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          aria-label="Navegação móvel"
          className="hero-enter border-t border-border bg-background px-5 py-6 lg:hidden"
        >
          <div className="mx-auto flex max-w-lg flex-col">
            {navigation.map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-primary" }}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 font-display text-sm tracking-[0.12em] uppercase transition-colors hover:text-primary"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappUrl("Olá, M Motors! Gostaria de atendimento.")}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants(), "mt-6 w-full")}
            >
              <MessageCircle className="size-4" /> Falar no WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
