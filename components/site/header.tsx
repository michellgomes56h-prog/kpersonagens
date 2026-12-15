import { MessageCircle } from "lucide-react";

import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { MENSAGEM_ORCAMENTO, whatsappUrl } from "@/lib/whatsapp";

export function Header() {
  return (
    <header className="bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-5">
        <a href="#topo" aria-label="Kpersonagens, início">
          <Logo className="text-xl sm:text-2xl" />
        </a>
        <Button asChild size="sm" variant="vermelho" className="balanca px-3.5 text-[13px] sm:px-4 sm:text-sm">
          <a
            href={whatsappUrl(MENSAGEM_ORCAMENTO)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Chamar no WhatsApp
          </a>
        </Button>
      </div>
      <div aria-hidden="true" className="faixa-tricolor" />
    </header>
  );
}
