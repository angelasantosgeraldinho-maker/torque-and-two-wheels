import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/page-hero";
import { siteConfig, whatsappUrl } from "@/lib/site";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade | M Motors" },
      { name: "description", content: "Entenda como o site da M Motors trata dados informados nos formulários, armazenamento local e serviços externos." },
      { property: "og:title", content: "Política de Privacidade | M Motors" },
      { property: "og:description", content: "Informações claras sobre dados, contato e privacidade no site da M Motors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  {
    title: "1. Dados que você informa",
    content: "Nos formulários de financiamento, avaliação de troca e contato, você pode informar nome, telefone, e-mail, dados do veículo e outras informações relacionadas ao atendimento. O preenchimento do consentimento é obrigatório para prosseguir.",
  },
  {
    title: "2. Como os formulários funcionam",
    content: "Este site não possui uma base de dados de leads. Ao enviar um formulário, as informações são organizadas no seu navegador e uma conversa com a M Motors é aberta no WhatsApp. O envio só se concretiza quando você confirmar a mensagem nesse aplicativo.",
  },
  {
    title: "3. Fotos do veículo",
    content: "As fotos escolhidas no formulário de avaliação permanecem no seu aparelho e não são carregadas pelo site. Se desejar compartilhá-las, você deve anexá-las manualmente à conversa no WhatsApp.",
  },
  {
    title: "4. Finalidade e compartilhamento",
    content: "Os dados enviados voluntariamente são usados para responder à solicitação, apresentar informações sobre veículos, avaliar uma possível troca ou orientar sobre financiamento. Não vendemos dados pessoais. O tratamento por terceiros pode ocorrer quando necessário ao atendimento solicitado, respeitadas as finalidades informadas e a legislação aplicável.",
  },
  {
    title: "5. Armazenamento essencial",
    content: "O site usa armazenamento local apenas para lembrar que você fechou o aviso de privacidade. Não são configurados cookies de publicidade ou ferramentas de rastreamento comportamental por este site.",
  },
  {
    title: "6. Serviços externos",
    content: "Links e recursos de WhatsApp, Instagram e Google Maps são operados por suas respectivas empresas. Ao utilizá-los, suas políticas de privacidade e condições também passam a se aplicar. O mapa incorporado pode receber dados técnicos do seu acesso, como endereço IP, conforme as políticas do Google.",
  },
  {
    title: "7. Seus direitos",
    content: "Você pode solicitar confirmação de tratamento, acesso, correção ou eliminação dos seus dados pessoais, nos limites da Lei Geral de Proteção de Dados. Para isso, entre em contato com a M Motors pelo WhatsApp informado abaixo.",
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Transparência" title="Política de Privacidade." description="Como a M Motors trata as informações que você escolhe compartilhar durante o atendimento." />
      <article className="container-shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[240px_1fr] lg:gap-20">
        <aside><p className="text-xs leading-6 text-muted-foreground lg:sticky lg:top-28">Última atualização: dezembro de 2026.<br /><br />Controlador: {siteConfig.legalName}<br />CNPJ {siteConfig.cnpj}</p></aside>
        <div className="max-w-3xl">
          <p className="border-b border-border pb-8 text-base leading-8 text-muted-foreground">Esta política explica o funcionamento do site da M Motors e as escolhas disponíveis a você. Ao continuar para um serviço externo, revise também as condições desse serviço.</p>
          {sections.map((section) => (
            <section key={section.title} className="border-b border-border py-8">
              <h2 className="font-display text-lg font-medium tracking-wide text-foreground">{section.title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{section.content}</p>
            </section>
          ))}
          <div className="mt-8 bg-card p-6">
            <h2 className="font-display text-lg font-medium">Fale sobre privacidade</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">Solicitações relacionadas aos seus dados podem ser feitas pelo WhatsApp {siteConfig.phoneDisplay}.</p>
            <a href={whatsappUrl("Olá, M Motors! Gostaria de falar sobre privacidade e meus dados pessoais.")} target="_blank" rel="noreferrer" className="mt-5 inline-flex text-sm text-primary underline underline-offset-4">Entrar em contato</a>
          </div>
        </div>
      </article>
    </>
  );
}
