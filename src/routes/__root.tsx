import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { CookieNotice } from "@/components/cookie-notice";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="container-shell flex min-h-[65svh] items-center justify-center py-20 text-center">
      <div className="max-w-lg">
        <p className="eyebrow">Erro 404</p>
        <h1 className="display-title mt-5 text-5xl uppercase sm:text-6xl">Página não encontrada</h1>
        <p className="mt-5 text-sm leading-7 text-muted-foreground">
          O endereço pode ter mudado. Volte ao início ou explore nossa vitrine.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="inline-flex min-h-12 items-center rounded-md bg-primary px-6 font-display text-xs font-semibold tracking-widest text-primary-foreground uppercase">Ir ao início</Link>
          <Link to="/estoque" className="inline-flex min-h-12 items-center rounded-md border border-border px-6 font-display text-xs font-semibold tracking-widest uppercase">Ver estoque</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="container-shell flex min-h-[65svh] items-center justify-center py-20 text-center">
      <div className="max-w-md">
        <p className="eyebrow">Algo saiu do trajeto</p>
        <h1 className="display-title mt-5 text-4xl uppercase">Esta página não carregou</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">Tente novamente ou volte ao início.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="min-h-12 cursor-pointer rounded-md bg-primary px-6 font-display text-xs font-semibold tracking-widest text-primary-foreground uppercase">Tentar novamente</button>
          <a href="/" className="inline-flex min-h-12 items-center rounded-md border border-border px-6 font-display text-xs font-semibold tracking-widest uppercase">Ir ao início</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "M Motors | Veículos de alto padrão em Cianorte" },
      { name: "description", content: "M Motors Quality Car: automóveis e motocicletas de alto padrão em Cianorte, PR. Atendimento direto pelo WhatsApp." },
      { name: "author", content: "M Motors Quality Car" },
      { property: "og:title", content: "M Motors | Qualidade em silêncio" },
      { property: "og:description", content: "Uma vitrine de veículos especiais e atendimento próximo em Cianorte, PR." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      <main><Outlet /></main>
      <SiteFooter />
      <WhatsAppFloat />
      <CookieNotice />
    </QueryClientProvider>
  );
}
