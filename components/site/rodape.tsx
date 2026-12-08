/*
 * Rodapé adaptado do componente "footer-02" (MIT License) de Hirael.
 * Alterações para a Kpersonagens: removidas as colunas Product, Resources e
 * Company e os links Terms, Privacy e Status; conteúdo e cores próprios.
 */

import { Clock, AtSign, Mail, MapPin, MessageCircle } from "lucide-react";

import { Logo } from "@/components/site/logo";
import { MENSAGEM_ORCAMENTO, whatsappUrl } from "@/lib/whatsapp";

const horarios = [
  { dias: "Seg e Qua", horas: "09h–17h" },
  { dias: "Ter, Qui e Sex", horas: "09h–18h" },
  { dias: "Sáb e Dom", horas: "Fechado" },
];

export function Rodape() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Logo className="text-3xl text-primary-foreground" />
            <p className="mt-3 text-base">Festas e Eventos | Kpersonagens</p>
            <p className="mt-1 text-base">Empresa desde 2022</p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Contatos</h3>
            <ul className="mt-4 space-y-3 text-base">
              <li>
                <a
                  href={whatsappUrl(MENSAGEM_ORCAMENTO)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                  WhatsApp +55 47 9790-5314
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/kpersonagens"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <AtSign className="size-4 shrink-0" aria-hidden="true" />
                  Instagram @kpersonagens
                </a>
              </li>
              <li>
                <a
                  href="mailto:keilahana50@gmail.com"
                  className="flex items-center gap-2 break-all underline-offset-4 hover:underline"
                >
                  <Mail className="size-4 shrink-0" aria-hidden="true" />
                  keilahana50@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Endereço</h3>
            <p className="mt-4 flex items-start gap-2 text-base">
              <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
              <span>Rua Carlos Koepp, 91, Saguaçu, Joinville/SC</span>
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Horário</h3>
            <ul className="mt-4 space-y-2 text-base">
              {horarios.map((h) => (
                <li key={h.dias} className="flex items-start gap-2">
                  <Clock className="mt-1 size-4 shrink-0" aria-hidden="true" />
                  <span>
                    {h.dias}: {h.horas}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/30 pt-6 text-sm">
          © 2026 Kpersonagens.
        </div>
      </div>
    </footer>
  );
}
