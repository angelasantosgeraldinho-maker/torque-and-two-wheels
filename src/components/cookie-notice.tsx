import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const consentKey = "m-motors-privacy-notice";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem(consentKey) !== "understood");
  }, []);

  if (!visible) return null;

  const acknowledge = () => {
    localStorage.setItem(consentKey, "understood");
    setVisible(false);
  };

  return (
    <aside
      aria-label="Aviso de privacidade"
      className="hero-enter fixed right-4 bottom-20 left-4 z-40 mx-auto max-w-md glass-panel p-5 shadow-elegant sm:right-6 sm:bottom-6 sm:left-auto"
    >
      <p className="text-sm leading-6 text-muted-foreground">
        Usamos apenas armazenamento essencial para lembrar este aviso. Ao continuar para o WhatsApp ou o mapa, as políticas desses serviços também se aplicam.
      </p>
      <div className="mt-4 flex items-center justify-between gap-4">
        <Link to="/privacidade" className="text-xs text-primary underline underline-offset-4">
          Política de privacidade
        </Link>
        <Button size="sm" onClick={acknowledge}>Entendi</Button>
      </div>
    </aside>
  );
}
