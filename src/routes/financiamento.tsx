import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Calculator, Info, MessageCircle } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { ConsentField, Field, inputClass } from "@/components/ui/form-controls";
import { calculateInstallment, formatCurrency } from "@/lib/finance";
import { whatsappUrl } from "@/lib/site";
import { fullVehicleName, vehicles } from "@/lib/vehicles";

export const Route = createFileRoute("/financiamento")({
  head: () => ({
    meta: [
      { title: "Financiamento | M Motors Cianorte" },
      { name: "description", content: "Faça uma estimativa de parcelas e envie seu perfil para a M Motors analisar as possibilidades de financiamento." },
      { property: "og:title", content: "Financiamento | M Motors" },
      { property: "og:description", content: "Planeje seu próximo veículo com uma estimativa simples e atendimento direto." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FinancingPage,
});

function FinancingPage() {
  const [value, setValue] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [months, setMonths] = useState("");
  const [rate, setRate] = useState("");

  const installment = useMemo(() => {
    if (!value || !downPayment || !months || !rate) return null;
    return calculateInstallment(Number(value), Number(downPayment), Number(months), Number(rate));
  }, [value, downPayment, months, rate]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const estimate = installment ? formatCurrency(installment) : "não calculada";
    const message = [
      "Olá, M Motors! Gostaria de conversar sobre financiamento.",
      "",
      `Nome: ${form.get("nome")}`,
      `WhatsApp: ${form.get("whatsapp")}`,
      `E-mail: ${form.get("email") || "Não informado"}`,
      `Veículo de interesse: ${form.get("veiculo") || "Ainda não defini"}`,
      `Valor considerado: ${formatCurrency(Number(value))}`,
      `Entrada: ${formatCurrency(Number(downPayment))}`,
      `Prazo: ${months} meses`,
      `Taxa usada na simulação: ${rate}% ao mês`,
      `Parcela estimada: ${estimate}`,
      "",
      "Entendo que a simulação não é uma proposta de crédito.",
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHero eyebrow="Financiamento" title="Planeje o próximo movimento." description="Faça uma estimativa com seus próprios valores e depois converse com a equipe. As condições reais dependem da análise e aprovação da instituição financeira." />
      <section className="container-shell grid gap-12 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="eyebrow">Como funciona</p>
          <div className="mt-7 space-y-7">
            {[
              ["01", "Conte o que você procura", "Escolha um veículo da vitrine ou descreva o perfil que procura."],
              ["02", "Envie seus dados", "A conversa segue pelo WhatsApp com as informações que você preencher."],
              ["03", "Receba a orientação", "A equipe apresenta os próximos passos para análise junto à instituição financeira."],
            ].map(([number, title, text]) => (
              <div key={number} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border pb-7 last:border-b-0">
                <span className="font-display text-sm text-primary">{number}</span>
                <div><h2 className="font-display text-base font-medium">{title}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-3 bg-secondary/60 p-5 text-xs leading-6 text-muted-foreground"><Info className="mt-1 size-4 shrink-0 text-primary" /><p>A estimativa usa a taxa que você informar, não representa oferta, não inclui tarifas, seguros ou impostos e não tem valor contratual.</p></div>
        </div>

        <form onSubmit={submit} className="border border-border bg-card p-5 sm:p-8">
          <div className="flex items-center gap-3 border-b border-border pb-6"><Calculator className="size-5 text-primary" /><h2 className="font-display text-xl font-medium tracking-wide uppercase">Simule e converse</h2></div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <Field id="fin-value" label="Valor considerado (R$)"><input id="fin-value" name="valor" type="number" min="1" step="0.01" required inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Ex.: 150000" className={inputClass} /></Field>
            <Field id="fin-down" label="Entrada (R$)"><input id="fin-down" name="entrada" type="number" min="0" step="0.01" required inputMode="decimal" value={downPayment} onChange={(e) => setDownPayment(e.target.value)} placeholder="Ex.: 30000" className={inputClass} /></Field>
            <Field id="fin-months" label="Prazo (meses)"><input id="fin-months" name="prazo" type="number" min="1" max="120" step="1" required inputMode="numeric" value={months} onChange={(e) => setMonths(e.target.value)} placeholder="Ex.: 48" className={inputClass} /></Field>
            <Field id="fin-rate" label="Taxa para estimativa (% a.m.)" hint="Informe uma taxa apenas para o cálculo."><input id="fin-rate" name="taxa" type="number" min="0" step="0.01" required inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="Ex.: 1,50" className={inputClass} /></Field>
          </div>
          <div className="mt-6 border border-primary/25 bg-primary/5 p-5" aria-live="polite">
            <p className="text-[0.62rem] tracking-[0.15em] text-muted-foreground uppercase">Parcela mensal estimada</p>
            <p className="mt-2 font-display text-3xl font-medium text-primary">{installment ? formatCurrency(installment) : "—"}</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">Preencha os quatro campos para calcular. Resultado apenas indicativo.</p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Field id="fin-name" label="Seu nome"><input id="fin-name" name="nome" autoComplete="name" required className={inputClass} placeholder="Como podemos chamar você?" /></Field>
            <Field id="fin-phone" label="Seu WhatsApp"><input id="fin-phone" name="whatsapp" type="tel" autoComplete="tel" required className={inputClass} placeholder="(44) 99999-9999" /></Field>
            <Field id="fin-email" label="E-mail (opcional)"><input id="fin-email" name="email" type="email" autoComplete="email" className={inputClass} placeholder="voce@email.com" /></Field>
            <Field id="fin-vehicle" label="Veículo de interesse"><select id="fin-vehicle" name="veiculo" className={inputClass}><option value="">Ainda não defini</option>{vehicles.map((vehicle) => <option key={vehicle.slug} value={fullVehicleName(vehicle)}>{fullVehicleName(vehicle)}</option>)}</select></Field>
          </div>
          <div className="mt-7"><ConsentField id="fin-consent" /></div>
          <Button type="submit" size="lg" className="mt-7 w-full"><MessageCircle className="size-5" /> Enviar pelo WhatsApp <ArrowUpRight className="size-4" /></Button>
        </form>
      </section>
    </>
  );
}
