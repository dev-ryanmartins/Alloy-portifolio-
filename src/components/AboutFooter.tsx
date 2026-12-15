import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function AboutFooter() {
  const [copiedTag, setCopiedTag] = useState<'discord' | 'email' | null>(null);

  const handleCopy = async (value: string, key: 'discord' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedTag(key);
      window.setTimeout(() => {
        setCopiedTag((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      setCopiedTag(key);
      window.setTimeout(() => {
        setCopiedTag((prev) => (prev === key ? null : prev));
      }, 2200);
    }
  };

  return (
    <footer id="contato" className="bg-[#12141C] pt-14 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-white/10">
          {/* Versatility Narrative */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF37] mb-2">
              Sobre o Trabalho &amp; Versatilidade
            </p>
            <h2 className="font-classical text-2xl sm:text-3xl font-bold text-[#F8F9FA] text-balance">
              Do estilo clássico de loja às coleções imperiais autorais
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Como artista digital, adapto o traço com fidelidade tanto para o
              estilo leve, fofo e vibrante das lojas de aplicativos de comunidade
              (como <span className="text-[#F8F9FA] font-medium">Borboletas de Luz</span>{' '}
              e mascotes expressivos) quanto para criações exclusivas inspiradas na
              antiguidade greco-romana — sempre priorizando silhueta limpa em miniatura
              e legibilidade no chat.
            </p>
          </div>

          {/* Commission / Recruitment Contact Card */}
          <div className="lg:col-span-5 rounded-[20px] bg-[#171A24] border border-[#D4AF37]/30 p-6">
            <h3 className="font-classical text-lg font-bold text-[#F8F9FA]">
              Contato para Encomendas &amp; Vagas
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
              Disponível para pacotes sazonais, eventos de comunidade e criação de
              sets completos. Copie uma tag abaixo para falar com Alloy (Aloy).
            </p>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => handleCopy('_angel.boss', 'discord')}
                className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#0B0C10] border border-white/15 hover:border-[#D4AF37]/70 transition-colors text-left cursor-pointer"
              >
                <div>
                  <div className="text-[11px] text-slate-400">
                    Discord / Comunidade
                  </div>
                  <div className="text-sm font-semibold text-[#F8F9FA]">
                    _angel.boss
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5D061] whitespace-nowrap shrink-0">
                  {copiedTag === 'discord' ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copiar Tag
                    </>
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy('tenshialloy@gmail.com', 'email')}
                className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#0B0C10] border border-white/15 hover:border-[#D4AF37]/70 transition-colors text-left cursor-pointer"
              >
                <div>
                  <div className="text-[11px] text-slate-400">
                    E-mail Profissional
                  </div>
                  <div className="text-sm font-semibold text-[#F8F9FA]">
                    tenshialloy@gmail.com
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5D061] whitespace-nowrap shrink-0">
                  {copiedTag === 'email' ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copiar E-mail
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Footer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="font-classical tracking-[0.14em] text-slate-300">
            ALLOY · ALOY STUDIO
          </div>
          <div>
            Portfólio de Molduras, Balões, Figurinhas e Banners · 2026
          </div>
        </div>
      </div>
    </footer>
  );
}
