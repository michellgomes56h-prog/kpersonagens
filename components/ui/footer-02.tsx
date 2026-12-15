// Rounded Top Footer from Hirael <https://hirael.com/blocks/footer/footer-02>
// MIT · Mohammad Shehadeh · https://github.com/MohammadShehadeh/hirael
//
// Adaptado para a Kpersonagens: removidas as colunas Product, Resources e Company
// e os links Terms, Privacy e Status; fundo azul-royal com faixa amarela e vermelha, conteúdo e textos próprios.
// A entrada animada passou a acontecer quando o rodapé aparece na tela (ao rolar).

import { AtSign, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import * as React from 'react';
import { cn } from '@/lib/utils';
import { MENSAGEM_ORCAMENTO, whatsappUrl } from '@/lib/whatsapp';

interface FooterItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  external?: boolean;
}

interface FooterColumn {
  title: string;
  items: readonly FooterItem[];
}

// Entrada ao rolar a página (classe .revelar em globals.css); sem animação para quem prefere menos movimento
const ENTER = 'revelar';

const COLUMNS: readonly FooterColumn[] = [
  {
    title: 'Contatos',
    items: [
      {
        label: 'WhatsApp +55 47 9790-5314',
        icon: MessageCircle,
        href: whatsappUrl(MENSAGEM_ORCAMENTO),
        external: true,
      },
      {
        label: 'Instagram @kpersonagens',
        icon: AtSign,
        href: 'https://www.instagram.com/kpersonagens',
        external: true,
      },
      { label: 'keilahana50@gmail.com', icon: Mail, href: 'mailto:keilahana50@gmail.com' },
    ],
  },
  {
    title: 'Endereço',
    items: [{ label: 'Rua Carlos Koepp, 91, Saguaçu, Joinville/SC', icon: MapPin }],
  },
  {
    title: 'Horário',
    items: [
      { label: 'Seg e Qua: 09h–17h', icon: Clock },
      { label: 'Ter, Qui e Sex: 09h–18h', icon: Clock },
      { label: 'Sáb e Dom: fechado', icon: Clock },
    ],
  },
];

const Footer02 = () => {
  return (
    // O fundo cinza da faixa externa continua o da seção de cima (branco), para os cantos arredondados ficarem limpos.
    <div className="bg-background">
      <footer
        data-slot="footer"
        className="relative mx-2 rounded-t-3xl border-t border-primary-foreground/30 bg-primary text-primary-foreground xl:mx-4"
      >
        <div aria-hidden className="faixa-rodape absolute left-1/2 top-0 w-40 -translate-x-1/2 rounded-b-full" />
        <div data-slot="footer-inner" className="relative mx-auto w-full max-w-[1480px] px-4 py-12 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(35%_128px_at_50%_0%,color-mix(in_oklch,var(--primary-foreground)_18%,transparent),transparent)]"
          />

          <div className="relative flex flex-col gap-10 lg:flex-row">
            <div data-slot="footer-brand" className={cn(ENTER, 'flex flex-col gap-2 lg:w-1/3')}>
              <span className="font-display text-3xl font-bold leading-none tracking-tight">
                Kpersonagens
              </span>
              <p className="mt-1 max-w-xs text-base leading-relaxed">Festas e Eventos | Kpersonagens</p>
              <p className="max-w-xs text-base leading-relaxed">Empresa desde 2022</p>
            </div>

            <nav
              data-slot="footer-nav"
              aria-label="Rodapé"
              className="grid flex-1 grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-3"
            >
              {COLUMNS.map((col) => (
                <div data-slot="footer-column" key={col.title} className={ENTER}>
                  <h3 className="font-display text-lg font-semibold text-amarelo">{col.title}</h3>
                  <ul className="mt-3 space-y-2.5">
                    {col.items.map((item) => {
                      const Icon = item.icon;
                      const conteudo = (
                        <>
                          <Icon className="mt-1 size-4 shrink-0" aria-hidden />
                          <span className="break-words">{item.label}</span>
                        </>
                      );
                      return (
                        <li key={item.label}>
                          {item.href ? (
                            <a
                              href={item.href}
                              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                              className="flex items-start gap-2 text-base underline-offset-4 transition-transform duration-150 hover:translate-x-0.5 hover:underline"
                            >
                              {conteudo}
                            </a>
                          ) : (
                            <span className="flex items-start gap-2 text-base">{conteudo}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div
            data-slot="footer-meta"
            className={cn(
              ENTER,
              'relative mt-10 flex flex-col items-start justify-between gap-3 border-t border-primary-foreground/30 pt-6',
              'sm:flex-row sm:items-center',
            )}
          >
            <p className="text-sm">© 2026 Kpersonagens.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer02;
