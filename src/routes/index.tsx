import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { siteConfig, formatBRL } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${siteConfig.creatorName} — Acesso VIP exclusivo` },
      { name: "description", content: "Conteúdo exclusivo para assinantes maiores de 18 anos. Assine via Pix." },
      { property: "og:title", content: `${siteConfig.creatorName} — Acesso VIP` },
      { property: "og:description", content: "Meu lado mais provocante está reservado para quem assina." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function AgeGate({ onConfirm }: { onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-6 backdrop-blur-xl">
      <div className="glass max-w-sm rounded-3xl p-8 text-center">
        <p className="text-5xl font-display text-primary">18+</p>
        <h2 className="mt-4 font-display text-2xl">Conteúdo adulto</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Este site contém material destinado exclusivamente a maiores de 18 anos. Ao continuar, você confirma ter 18 anos ou mais.
        </p>
        <button onClick={onConfirm} className="bg-cta mt-6 w-full rounded-full py-4 font-semibold text-primary-foreground transition hover:scale-[1.02]">
          Tenho 18 anos ou mais
        </button>
        <a href="https://www.google.com" className="mt-3 block text-sm text-muted-foreground underline">Sair</a>
      </div>
    </div>
  );
}

function Index() {
  const [adult, setAdult] = useState(true);
  useEffect(() => setAdult(localStorage.getItem("age-ok") === "1"), []);
  const { plan } = siteConfig;

  return (
    <main className="min-h-screen bg-background text-foreground">
      {!adult && <AgeGate onConfirm={() => { localStorage.setItem("age-ok", "1"); setAdult(true); }} />}

      <section className="hero-section bg-hero flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-14 text-center sm:px-8 sm:py-16">
        <div className="hero-gallery" aria-label="Galeria de fotos e vídeo">
          <div className="hero-gallery__photo-frame hero-gallery__photo-frame--left">
            <img src={siteConfig.heroImages.left} alt="Retrato de Anz Liz" className="hero-gallery__photo" />
          </div>
          <div className="hero-gallery__video-frame">
            <video src={siteConfig.heroVideoUrl} autoPlay muted loop playsInline preload="auto" aria-label="Prévia em vídeo de Anz Liz" className="hero-gallery__video" />
          </div>
          <div className="hero-gallery__photo-frame hero-gallery__photo-frame--right">
            <img src={siteConfig.heroImages.right} alt="Retrato de Anz Liz" className="hero-gallery__photo" />
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-10 w-full max-w-2xl sm:mt-12">
          <p className="text-xs uppercase tracking-[0.4em] text-primary">{siteConfig.creatorName}</p>
          <h1 className="hero-title mt-4 whitespace-pre-line sm:mt-5">{siteConfig.heroTitle}</h1>
          <p className="mx-auto mt-5 max-w-md text-base text-muted-foreground sm:mt-6 sm:text-lg">{siteConfig.heroSubtitle}</p>
          <a href={siteConfig.checkoutUrl} className="bg-cta mt-8 inline-flex max-w-full items-center justify-center rounded-full px-7 py-4 text-center text-xs font-bold tracking-wider text-primary-foreground transition hover:scale-105 sm:mt-10 sm:px-8 sm:py-5 sm:text-sm">
            {siteConfig.heroCta}
          </a>
          <p className="mt-4 text-xs text-muted-foreground">18+ • Acesso online • Assinatura via Pix</p>
        </div>
      </section>

      <section id="assinar" className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-md text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Seu convite está aqui</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Seu acesso exclusivo começa aqui.</h2>
          <p className="mt-4 text-muted-foreground">Entre para o meu espaço VIP e acompanhe os conteúdos reservados para assinantes.</p>
          <div className="glass mt-10 rounded-3xl p-8 text-left">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">{plan.name}</p>
            <p className="mt-3 font-display text-5xl">{formatBRL(plan.priceCents)}<span className="font-sans text-base text-muted-foreground"> /mês</span></p>
            <ul className="mt-6 space-y-3">
              {plan.benefits.map((b) => (
                <li key={b} className="flex gap-3"><span className="text-primary">♥</span>{b}</li>
              ))}
            </ul>
            <a href={siteConfig.checkoutUrl} className="bg-cta mt-8 block w-full rounded-full py-5 text-center font-bold tracking-wider text-primary-foreground transition hover:scale-[1.02]">
              ASSINAR AGORA
            </a>
            <p className="mt-4 text-center text-xs text-muted-foreground">Pagamento via Pix • Confira as condições na finalização</p>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">Conteúdo destinado exclusivamente a maiores de 18 anos.</p>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-primary">Um espaço só nosso</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">Mais pertinho de mim.</h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              Preparei um espaço especial para quem quer acompanhar meus conteúdos exclusivos, ver novidades e descobrir um lado meu que não compartilho publicamente.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["♡", "Fotos exclusivas", "Ensaios e registros especiais disponíveis para assinantes."],
              ["▶", "Vídeos especiais", "Conteúdos em vídeo preparados para o meu espaço VIP."],
              ["✦", "Novidades frequentes", "Sempre que tiver conteúdo novo, você poderá conferir por aqui."],
            ].map(([icon, title, description]) => (
              <article key={title} className="glass rounded-3xl p-7">
                <span className="text-3xl text-primary" aria-hidden="true">{icon}</span>
                <h3 className="mt-5 font-display text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/30 px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-primary">Seu espaço VIP</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">O que te espera por lá?</h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              Uma experiência feita para quem gosta de acompanhar tudo de pertinho, com acesso reservado e novidades em um só lugar.
            </p>
            <ul className="mt-7 space-y-4">
              {plan.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 text-primary">♥</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <a href={siteConfig.checkoutUrl} className="bg-cta mt-9 inline-flex rounded-full px-8 py-4 text-center text-sm font-bold tracking-wide text-primary-foreground transition hover:scale-[1.02]">
              QUERO SER VIP
            </a>
          </div>
          <div className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
            <p className="relative text-xs uppercase tracking-[0.35em] text-primary">Acesso reservado</p>
            <p className="relative mt-5 font-display text-4xl">ANZ LIZ</p>
            <p className="relative mt-3 text-sm leading-6 text-muted-foreground">Seu cantinho exclusivo para acompanhar fotos, vídeos e atualizações especiais.</p>
            <div className="relative mt-8 rounded-2xl border border-primary/30 bg-background/60 p-5 text-center">
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Plano mensal</p>
              <p className="mt-2 font-display text-4xl">{formatBRL(plan.priceCents)}<span className="font-sans text-sm text-muted-foreground"> /mês</span></p>
              <p className="mt-2 text-xs text-muted-foreground">Acesso mediante confirmação do pagamento</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Simples e rápido</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Como funciona?</h2>
          <div className="mt-12 grid gap-8 text-left sm:grid-cols-3">
            {[
              ["01", "Escolha seu acesso", "Clique no botão e siga para a página segura de assinatura."],
              ["02", "Faça o pagamento", "Conclua o pagamento via Pix conforme as instruções exibidas."],
              ["03", "Aproveite o VIP", "Após a confirmação, siga as orientações da plataforma para acessar."],
            ].map(([number, title, description]) => (
              <div key={number} className="glass rounded-3xl p-6">
                <span className="font-display text-4xl text-primary">{number}</span>
                <h3 className="mt-4 font-display text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/30 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-primary">Dúvidas?</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">Perguntas frequentes</h2>
          </div>
          <div className="mt-10 space-y-3">
            {[
              ["Quem pode assinar?", "A assinatura é destinada exclusivamente a pessoas maiores de 18 anos."],
              ["Como faço o pagamento?", "O pagamento é realizado via Pix, seguindo as instruções apresentadas na página de assinatura."],
              ["Quando recebo o acesso?", "O acesso é liberado após a confirmação do pagamento, conforme o processamento da plataforma."],
              ["A assinatura é mensal?", "Sim. O valor anunciado é mensal. Confira as condições de renovação na etapa de pagamento antes de concluir."],
              ["Como posso cancelar?", "Consulte as condições e instruções de cancelamento na plataforma de pagamento ou na página de Cancelamento deste site."],
            ].map(([question, answer]) => (
              <details key={question} className="glass group rounded-2xl p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {question}
                  <span className="text-xl text-primary transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>



      <footer className="border-t border-border px-6 py-10 text-center text-xs text-muted-foreground">
        <p>Conteúdo restrito a maiores de 18 anos.</p>
        <nav className="mt-4 flex flex-wrap justify-center gap-4">
          {([["termos", "Termos de Uso"], ["privacidade", "Privacidade"], ["cancelamento", "Cancelamento"], ["contato", "Contato"]] as const).map(([s, l]) => (
            <Link key={s} to="/legal/$slug" params={{ slug: s }} className="hover:text-primary">{l}</Link>
          ))}
        </nav>
      </footer>
    </main>
  );
}
