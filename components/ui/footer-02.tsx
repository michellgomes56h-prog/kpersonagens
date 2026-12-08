// Adaptado de Rounded Top Footer (Hirael) — MIT · Mohammad Shehadeh
// https://hirael.com/blocks/footer/footer-02
// https://github.com/MohammadShehadeh/hirael
import { ArrowRight, MapPin } from "lucide-react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { ShinyButton } from "@/components/ui/shiny-button";

interface Footer02Props { onBudget: () => void; effects?: boolean }
const ENTER = "animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out fill-mode-both motion-reduce:animate-none";
const stagger = (i: number): CSSProperties => ({animationDelay: (i*60)+"ms"});
const LINKS = [{label:"Personagens",href:"#personagens"},{label:"Como funciona",href:"#como-funciona"},{label:"Perguntas frequentes",href:"#faq"},{label:"Localização",href:"#contato"}] as const;
const HOURS = ["Seg e Qua: 09h–17h","Ter, Qui e Sex: 09h–18h","Sáb e Dom: Fechado"];
const LINK = "text-sm leading-relaxed text-white/85 transition-colors hover:text-white hover:underline underline-offset-4";
export default function Footer02({onBudget,effects=true}: Footer02Props) {
  const enter=effects?ENTER:"";
  return <footer data-slot="footer" className="relative mx-2 overflow-hidden rounded-t-[32px] border-t border-white/10 bg-[#17377e] text-white sm:mx-4 sm:rounded-t-[44px]">
    <div data-slot="footer-inner" className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-12 sm:px-8 lg:pt-16">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[radial-gradient(ellipse_at_top,#ffffff26,transparent_65%)]"/>
      <div className="relative flex flex-col gap-10 lg:flex-row">
        <div data-slot="footer-brand" className={cn(enter,"flex flex-col items-start gap-3 lg:w-1/3")}>
          <a href="#inicio" className="font-display text-3xl font-bold leading-none tracking-tight text-white sm:text-4xl">Kpersonagens</a>
          <p className="max-w-xs text-sm leading-relaxed text-white/85">Personagens vivos para festas infantis e eventos em Joinville e região. Empresa desde 2022.</p>
          <a href="#contato" className="flex max-w-xs items-start gap-2 text-xs leading-relaxed text-white/85 hover:text-white"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true"/>Rua Carlos Koepp, 91, Saguaçu, Joinville/SC</a>
          <ShinyButton onClick={onBudget} effects={effects} className="mt-2">Pedir orçamento <ArrowRight className="size-4" aria-hidden="true"/></ShinyButton>
        </div>
        <nav data-slot="footer-nav" aria-label="Rodapé" className="grid flex-1 grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-8">
          <div data-slot="footer-column" style={stagger(1)} className={enter}><h2 className="font-display text-lg font-bold">Explore</h2><ul className="mt-3 space-y-2.5">{LINKS.map(l=><li key={l.href}><a className={LINK} href={l.href}>{l.label}</a></li>)}</ul></div>
          <div data-slot="footer-column" style={stagger(2)} className={enter}><h2 className="font-display text-lg font-bold">Horários</h2><ul className="mt-3 space-y-2.5">{HOURS.map(h=><li key={h} className="text-sm leading-relaxed text-white/85">{h}</li>)}</ul></div>
          <div data-slot="footer-column" style={stagger(3)} className={cn(enter,"col-span-2 min-w-0 sm:col-span-1")}><h2 className="font-display text-lg font-bold">Contato</h2><ul className="mt-3 space-y-2.5"><li><button type="button" onClick={onBudget} className={cn(LINK,"text-left")}>WhatsApp · +55 47 9790-5314</button></li><li><a className={LINK} href="https://www.instagram.com/kpersonagens" target="_blank" rel="noreferrer">@kpersonagens</a></li><li><a className={cn(LINK,"break-all")} href="mailto:keilahana50@gmail.com">keilahana50@gmail.com</a></li></ul></div>
        </nav>
      </div>
      <div data-slot="footer-meta" style={stagger(4)} className={cn(enter,"relative mt-10 flex flex-col gap-3 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between")}><p className="text-xs text-white/80">© 2026 Kpersonagens. Todos os direitos reservados.</p><a href="#inicio" className="text-xs font-semibold text-white/85 hover:text-white">Voltar ao início ↑</a></div>
    </div>
  </footer>;
}
