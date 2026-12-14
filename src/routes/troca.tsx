import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Camera, Info, MessageCircle, X } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { ConsentField, Field, inputClass } from "@/components/ui/form-controls";
import { whatsappUrl } from "@/lib/site";

export const Route = createFileRoute("/troca")({
  head: () => ({
    meta: [
      { title: "Avaliação de troca | M Motors Cianorte" },
      { name: "description", content: "Conte os detalhes do seu carro ou moto para iniciar uma conversa sobre avaliação de troca com a M Motors." },
      { property: "og:title", content: "Avalie seu veículo na troca | M Motors" },
      { property: "og:description", content: "Envie as informações do seu veículo e agende a avaliação presencial." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TradePage,
});

function TradePage() {
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoError, setPhotoError] = useState("");

  const selectPhotos = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    if (selected.length > 6) {
      setPhotos([]);
      setPhotoError("Selecione no máximo 6 fotos.");
      event.target.value = "";
      return;
    }
    setPhotoError("");
    setPhotos(selected);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Olá, M Motors! Gostaria de avaliar meu veículo para uma possível troca.",
      "",
      `Nome: ${form.get("nome")}`,
      `WhatsApp: ${form.get("whatsapp")}`,
      "",
      `Veículo: ${form.get("marca")} ${form.get("modelo")} ${form.get("versao") || ""}`,
      `Ano: ${form.get("ano")}`,
      `Quilometragem: ${form.get("km")} km`,
      `Cor: ${form.get("cor")}`,
      `Conservação: ${form.get("conservacao")}`,
      `Observações: ${form.get("observacoes") || "Nenhuma"}`,
      `Fotos selecionadas: ${photos.length}`,
      "",
      photos.length > 0 ? "Vou anexar as fotos nesta conversa. Sei que a avaliação final é presencial." : "Sei que a avaliação final é presencial.",
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHero eyebrow="Avaliação de troca" title="Seu veículo atual pode abrir caminho." description="Preencha as informações para começar a conversa. A avaliação definitiva depende da análise presencial do veículo e de sua documentação." />
      <section className="container-shell grid gap-12 py-14 sm:py-20 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div>
          <p className="eyebrow">Antes de enviar</p>
          <h2 className="display-title mt-5 text-3xl uppercase">Detalhes fazem diferença.</h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">Informe os dados com precisão e, se quiser, separe até seis fotos. Elas ficam no seu aparelho até você anexá-las manualmente à conversa no WhatsApp.</p>
          <div className="mt-7 flex gap-3 bg-secondary/60 p-5 text-xs leading-6 text-muted-foreground"><Info className="mt-1 size-4 shrink-0 text-primary" /><p>O envio do formulário não garante valor de troca nem reserva de outro veículo. A avaliação final é sempre presencial.</p></div>
        </div>

        <form onSubmit={submit} className="border border-border bg-card p-5 sm:p-8">
          <h2 className="border-b border-border pb-6 font-display text-xl font-medium tracking-wide uppercase">Sobre seu veículo</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <Field id="trade-brand" label="Marca"><input id="trade-brand" name="marca" required className={inputClass} placeholder="Ex.: Volkswagen" /></Field>
            <Field id="trade-model" label="Modelo"><input id="trade-model" name="modelo" required className={inputClass} placeholder="Ex.: Amarok" /></Field>
            <Field id="trade-version" label="Versão (opcional)"><input id="trade-version" name="versao" className={inputClass} placeholder="Ex.: Extreme" /></Field>
            <Field id="trade-year" label="Ano"><input id="trade-year" name="ano" type="number" min="1900" step="1" required inputMode="numeric" className={inputClass} placeholder="Ex.: 2022" /></Field>
            <Field id="trade-km" label="Quilometragem"><input id="trade-km" name="km" type="number" min="0" step="1" required inputMode="numeric" className={inputClass} placeholder="Ex.: 45000" /></Field>
            <Field id="trade-color" label="Cor"><input id="trade-color" name="cor" required className={inputClass} placeholder="Ex.: Cinza" /></Field>
            <Field id="trade-condition" label="Estado de conservação"><select id="trade-condition" name="conservacao" required className={inputClass} defaultValue=""><option value="" disabled>Selecione</option><option value="Excelente">Excelente</option><option value="Muito bom">Muito bom</option><option value="Bom, com sinais de uso">Bom, com sinais de uso</option><option value="Precisa de reparos">Precisa de reparos</option></select></Field>
            <div className="sm:col-span-2"><Field id="trade-notes" label="Observações (opcional)"><textarea id="trade-notes" name="observacoes" rows={4} className={`${inputClass} resize-y py-3`} placeholder="Conte sobre revisões, acessórios, reparos ou detalhes importantes." /></Field></div>
          </div>

          <div className="mt-7">
            <label htmlFor="trade-photos" className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-input bg-background/40 p-6 text-center transition-colors hover:border-primary">
              <Camera className="size-6 text-primary" strokeWidth={1.4} />
              <span className="mt-3 font-display text-xs font-medium tracking-wider uppercase">Selecionar até 6 fotos</span>
              <span className="mt-2 text-xs text-muted-foreground">Você as anexará no WhatsApp depois.</span>
            </label>
            <input id="trade-photos" name="fotos" type="file" accept="image/*" multiple onChange={selectPhotos} className="sr-only" />
            {photoError && <p role="alert" className="mt-2 text-xs text-destructive">{photoError}</p>}
            {photos.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {photos.map((photo, index) => (
                  <span key={`${photo.name}-${index}`} className="flex max-w-full items-center gap-2 rounded-sm bg-secondary px-3 py-2 text-xs text-muted-foreground">
                    <span className="max-w-52 truncate">{photo.name}</span>
                    <button type="button" aria-label={`Remover ${photo.name}`} className="cursor-pointer text-foreground hover:text-primary" onClick={() => setPhotos((current) => current.filter((_, itemIndex) => itemIndex !== index))}><X className="size-3" /></button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <h2 className="mt-9 border-b border-border pb-6 font-display text-xl font-medium tracking-wide uppercase">Seu contato</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <Field id="trade-name" label="Seu nome"><input id="trade-name" name="nome" autoComplete="name" required className={inputClass} /></Field>
            <Field id="trade-phone" label="Seu WhatsApp"><input id="trade-phone" name="whatsapp" type="tel" autoComplete="tel" required className={inputClass} placeholder="(44) 99999-9999" /></Field>
          </div>
          <div className="mt-7"><ConsentField id="trade-consent" /></div>
          <Button type="submit" size="lg" className="mt-7 w-full"><MessageCircle className="size-5" /> Continuar no WhatsApp <ArrowUpRight className="size-4" /></Button>
        </form>
      </section>
    </>
  );
}
