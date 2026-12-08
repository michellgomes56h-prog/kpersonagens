import { MessageCircle } from "lucide-react";

import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { MENSAGEM_ORCAMENTO, whatsappUrl } from "@/lib/whatsapp";

export function Header() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#topo" aria-label="Kpersonagens, início">
          <Logo />
        </a>
        <Button asChild size="sm">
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
    </header>
  );
}
