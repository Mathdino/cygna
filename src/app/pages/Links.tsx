import { ArrowUpRight, Globe, Sparkles } from "lucide-react";
import CookieConsent from "../components/CookieConsent";
import { Symbol, Wordmark } from "../components/Logo";
import { Whatsapp } from "../components/SocialIcons";
import { CADASTRO_URL, SITE, TESTE_GRATIS_DIAS } from "../site/config";
import "../../styles/links.css";

/* ─── /links ──────────────────────────────────────────────────────────────── */
/* Página "link na bio" (estilo linkme): sem navbar/rodapé, pensada para o
   celular. Animações só em CSS (keyframes em styles/links.css), em looping,
   desligadas com prefers-reduced-motion. Fica noindex e fora do sitemap. */
export const LINKS = {
  title: "Links da Cygna",
  description:
    "Links oficiais da Cygna: fale com o suporte no WhatsApp, conheça o site e crie sua conta com 14 dias de teste grátis no sistema de agendamento para beleza.",
};

const WPP_MSG = "Olá! Vim pelo link da bio da Cygna e tenho uma dúvida.";
const WPP_URL = `https://wa.me/${SITE.contact.whatsapp ?? "5511958466313"}?text=${encodeURIComponent(WPP_MSG)}`;

export function LinksPage() {
  return (
    <>
      <main className="lk-bg lk-page relative overflow-hidden font-sans text-perola">
        {/* Fundo: brilhos lentos + partículas subindo */}
        <div className="lk-glow lk-glow--1" aria-hidden="true" />
        <div className="lk-glow lk-glow--2" aria-hidden="true" />
        <div className="lk-bubbles" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} style={{ ["--i" as string]: i, ["--s" as string]: `${4 + (i % 4) * 2}px`, ["--t" as string]: `${9 + (i % 5) * 2.2}s` }} />
          ))}
        </div>

        <div className="lk-stack relative z-10 mx-auto flex h-full w-full max-w-[440px] flex-col items-center justify-center px-4">
          {/* Avatar com ondas na água */}
          <div className="lk-avatar relative grid place-items-center">
            <span className="lk-ripple" aria-hidden="true" />
            <span className="lk-ripple lk-ripple--2" aria-hidden="true" />
            <span className="lk-ripple lk-ripple--3" aria-hidden="true" />
            <div className="lk-float relative">
              <Symbol className="h-24 w-24 rounded-[28px] shadow-[0_18px_40px_-12px_rgba(0,0,0,.55)]" />
            </div>
          </div>

          <h1 className="mt-6 flex flex-col items-center gap-2 text-center">
            <Wordmark className="text-[34px] text-perola" />
            <span className="sr-only">Cygna</span>
          </h1>
          <p className="mt-2 max-w-[300px] text-center text-[14.5px] leading-snug text-perola/70">
            A agenda que trabalha em silêncio para clínicas, salões e profissionais da beleza.
          </p>

          <ul className="mt-9 flex w-full flex-col gap-4">
            {/* 1 — Teste grátis (destaque) */}
            <li className="lk-in" style={{ ["--d" as string]: "0.05s" }}>
              <a href={CADASTRO_URL} target="_blank" rel="noopener" className="lk-card lk-card--hero group" data-link="cadastro">
                <span className="lk-card__inner">
                  <span className="lk-ico lk-ico--hero" aria-hidden="true">
                    <Sparkles className="lk-spark h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="lk-badge">
                      <span className="lk-badge__dot" />
                      {TESTE_GRATIS_DIAS} dias grátis
                    </span>
                    <span className="mt-1 block font-display text-[18px] font-semibold leading-tight text-tinta">Criar minha conta</span>
                    <span className="block text-[13px] leading-snug text-tinta/65">Teste completo, sem cartão de crédito</span>
                    {/* 14 dias acendendo um a um, em looping */}
                    <span className="lk-days" aria-hidden="true">
                      {Array.from({ length: TESTE_GRATIS_DIAS }, (_, i) => (
                        <i key={i} style={{ ["--n" as string]: i }} />
                      ))}
                    </span>
                  </span>
                  <ArrowUpRight className="lk-arrow h-5 w-5 shrink-0 text-tinta/70" aria-hidden="true" />
                </span>
              </a>
            </li>

            {/* 2 — WhatsApp */}
            <li className="lk-in" style={{ ["--d" as string]: "0.15s" }}>
              <a href={WPP_URL} target="_blank" rel="noopener" className="lk-card lk-card--wpp group" data-link="whatsapp">
                <span className="lk-card__inner">
                  <span className="lk-ico lk-ico--wpp" aria-hidden="true">
                    <span className="lk-ping" />
                    <Whatsapp className="relative h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[17px] font-semibold leading-tight">Dúvidas e suporte</span>
                    <span className="flex items-center gap-2 text-[13px] text-perola/70">
                      WhatsApp (11) 95846-6313
                    </span>
                    <span className="lk-typing" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </span>
                  <ArrowUpRight className="lk-arrow h-5 w-5 shrink-0 text-perola/60" aria-hidden="true" />
                </span>
              </a>
            </li>

            {/* 3 — Site */}
            <li className="lk-in" style={{ ["--d" as string]: "0.25s" }}>
              <a href="https://cygna.com.br/" target="_blank" rel="noopener" className="lk-card lk-card--site group" data-link="site">
                <span className="lk-card__inner">
                  <span className="lk-ico lk-ico--site" aria-hidden="true">
                    <span className="lk-orbit">
                      <i />
                    </span>
                    <Globe className="lk-globe relative h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[17px] font-semibold leading-tight">Conheça o site</span>
                    <span className="lk-url block text-[13px] text-perola/70">cygna.com.br</span>
                  </span>
                  <ArrowUpRight className="lk-arrow h-5 w-5 shrink-0 text-perola/60" aria-hidden="true" />
                </span>
              </a>
            </li>
          </ul>

        </div>

        {/* Lago com o cisne deslizando, preso ao rodapé da tela */}
        <div className="lk-foot absolute inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-[440px] flex-col items-center px-4">
          <div className="lk-lake" aria-hidden="true">
            <div className="lk-swan">
              <svg viewBox="0 0 100 100">
                <g fill="#FBF8F5">
                  <path d="M30 78C30 95 80 98 94 80C99 72 100 60 96 50C90 58 86 62 80 60C72 46 52 44 44 62C40 70 34 72 30 78Z" />
                  <path d="M34 76C18 62 44 44 36 26C32 14 20 10 17 20" fill="none" stroke="#FBF8F5" strokeWidth="8.5" strokeLinecap="round" />
                  <circle cx="19" cy="19" r="6" />
                  <path d="M16 15L3 27L18 24Z" fill="#FF7A59" />
                </g>
                <circle cx="21" cy="17" r="1.1" fill="#1E1B2E" />
              </svg>
            </div>
            <span className="lk-wave lk-wave--1" />
            <span className="lk-wave lk-wave--2" />
            <span className="lk-wave lk-wave--3" />
          </div>

          <p className="mt-1 text-[11.5px] text-perola/45">© Cygna · Sistema de agendamento para beleza</p>
        </div>
      </main>
      <CookieConsent />
    </>
  );
}
