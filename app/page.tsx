"use client";

import Image from "next/image";
import Footer02 from "@/components/ui/footer-02";
import { ShinyButton } from "@/components/ui/shiny-button";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, CalendarDays, Check, ChevronDown, Heart, Mail, MapPin, Menu, MessageCircle, Sparkles, X } from "lucide-react";
import { personagens } from "@/data/personagens";
import { whatsappUrl } from "@/lib/whatsapp";

function Instagram({ size = 24 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
}

const catalogo = personagens.filter(p => p.arquivo !== "chiquinha.jpg");
const instagram = "https://www.instagram.com/kpersonagens";
const endereco = "Rua Carlos Koepp, 91, Saguaçu, Joinville/SC";
const mapa = "https://www.google.com/maps?q=Rua+Carlos+Koepp+91+Saguacu+Joinville+SC";
const nav = [["Personagens","#personagens"],["Como funciona","#como-funciona"],["FAQ","#faq"],["Contato","#contato"]];
const perguntas = [
  ["Onde vocês atendem?", "A Kpersonagens atende festas infantis e eventos em Joinville e região. Informe o local da sua festa para consultar o atendimento."],
  ["Posso escolher mais de um personagem?", "Você pode selecionar personagens individuais e grupos no catálogo e consultar a disponibilidade de todos no mesmo orçamento."],
  ["Como faço para solicitar um orçamento?", "Escolha seus favoritos, clique em Pedir orçamento, preencha os dados da festa e envie a mensagem pelo WhatsApp."],
  ["Como consulto valores e disponibilidade?", "Informe a data, o local e os personagens desejados para conversar diretamente com a equipe pelo WhatsApp."],
];
const outline = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-primary bg-white px-5 py-2.5 text-sm font-bold text-primary transition hover:bg-secondary";
const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
const title = "font-display text-3xl font-bold leading-tight tracking-tight text-primary sm:text-5xl";
const eyebrow = "mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.17em] text-primary";

export default function Home() {
  const [selected, setSelected] = useState<string[]>([]);
  const [filter, setFilter] = useState("Todos");
  const [effects, setEffects] = useState(true);
  const [menu, setMenu] = useState(false);
  const [opened, setOpened] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressBar.current) progressBar.current.style.transform = "scaleX(" + progress + ")";
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  const items = catalogo.filter(p => filter === "Todos" || (filter === "Grupos" ? p.grupo : !p.grupo));
  function toggle(name: string) {
    setSelected(old => old.includes(name) ? old.filter(n => n !== name) : [...old,name]);
  }
  function budget() {
    setMenu(false);
    if (dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      setOpened(true);
    }
  }
  function close() { dialog.current?.close(); setOpened(false); }
  useEffect(() => {
    if (!opened) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [opened]);
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const date = String(f.get("data")).split("-").reverse().join("/");
    const message = ["Olá! Vim pelo site da Kpersonagens e gostaria de pedir um orçamento.", "", "Responsável: " + f.get("nome"), "Data da festa: " + date, "Cidade/bairro: " + f.get("local"), "Personagens: " + (selected.join(", ") || "Gostaria de conhecer as opções"), ...(f.get("obs") ? ["Observações: " + f.get("obs")] : [])].join("\n");
    window.location.href = whatsappUrl(message);
  }
  return (
    <div className={effects ? "kp-effects" : ""}>
      <style>{`
        html {scroll-padding-top: 88px}
        .kp-dots {background-image: radial-gradient(#1e4db71a 1px, transparent 1px);background-size:24px 24px}
        .kp-effects .kp-star {animation:kp-float 3.5s ease-in-out infinite alternate}
        .kp-effects .kp-middle {animation:kp-photo 5s ease-in-out infinite alternate}
        @keyframes kp-float {to {transform:translateY(-9px) rotate(12deg)}}
        @keyframes kp-photo {to {transform:translateY(-7px) rotate(3deg)}}
        .kp-effects .kp-card:hover img {transform:scale(1.035)}
        .kp-effects .kp-selected {animation:kp-pop .23s ease-out}
        @keyframes kp-pop {50%{transform:scale(1.12)}}
        @media(prefers-reduced-motion:reduce){.kp-effects *{animation:none!important;transition:none!important}}
        .kp-dialog::backdrop {background:#14234188;backdrop-filter:blur(4px)}
        details summary::-webkit-details-marker {display:none}
        details[open] .kp-chevron {transform:rotate(180deg)}
      `}</style>
      <header className="sticky top-0 z-40 border-b border-primary/10 bg-white/95 backdrop-blur-lg">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-50 h-[3px] overflow-hidden bg-primary/10">
          <div ref={progressBar} data-slot="kp-scroll-progress" style={{transform:"scaleX(0)"}} className="h-full w-full origin-left rounded-r-full bg-linear-to-r from-[#17377e] via-[#1e4db7] to-[#8ea6db] shadow-[0_0_8px_#1e4db780]" />
        </div>
        <div className={wrap+" flex h-[68px] items-center justify-between gap-2 sm:h-20"}>
          <a href="#inicio" className="font-display text-xl font-bold leading-none tracking-tight text-primary sm:text-3xl">Kpersonagens<span className="mt-1 block font-sans text-[8px] font-semibold tracking-[.18em]">FESTAS E EVENTOS</span></a>
          <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex">{nav.map(([label,href])=><a key={href} href={href} className="hover:text-primary">{label}</a>)}</nav>
          <div className="flex items-center gap-2">
            <ShinyButton onClick={budget} effects={effects} className="!min-h-10 !px-3 !py-2 !text-xs sm:!px-5 sm:!text-sm">Orçamento{selected.length ? " ("+selected.length+")" : ""}</ShinyButton>
            <button onClick={()=>setMenu(!menu)} aria-label={menu?"Fechar menu":"Abrir menu"} aria-expanded={menu} className="grid size-10 place-items-center rounded-xl bg-secondary text-primary lg:hidden">{menu?<X size={21}/>:<Menu size={21}/>}</button>
          </div>
        </div>
        {menu&&<nav className={wrap+" grid gap-4 pb-5 text-sm font-semibold text-primary lg:hidden"}>{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}</nav>}
      </header>
      <main>
        <section id="inicio" className="kp-dots relative isolate overflow-hidden bg-[#f3f6ff] pb-12 pt-10 sm:pb-20 sm:pt-16">
          <div className={wrap+" grid items-center gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10"}>
            <div>
              <div className={eyebrow}><Sparkles size={16}/> PERSONAGENS VIVOS</div>
              <h1 className="font-display text-[clamp(2.9rem,10.8vw,5.1rem)] font-bold leading-[.99] tracking-tight text-[#17377e]">A magia da sua festa <span className="mt-1 inline-block -rotate-1 rounded-xl bg-[#dce7ff] px-2 text-primary">ganha vida!</span></h1>
              <p className="my-5 max-w-xl text-[15px] leading-relaxed text-foreground/85 sm:text-lg">Personagens vivos para festas infantis e eventos em Joinville e região. Escolha os seus favoritos e faça parte dessa aventura.</p>
              <div className="flex flex-col gap-3 min-[460px]:flex-row"><ShinyButton href="#personagens" effects={effects}>Ver personagens <ArrowDown size={18}/></ShinyButton><button className={outline} onClick={budget}>Pedir orçamento <MessageCircle size={18}/></button></div>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-primary"><MapPin size={15}/> Joinville e região <span>·</span><a href={instagram} target="_blank" rel="noreferrer">@kpersonagens</a></div>
            </div>
            <div className="relative mx-auto h-[315px] w-full max-w-[500px] sm:h-[430px]">
              <span aria-hidden className="kp-star absolute left-[8%] top-[2%] z-10 text-4xl text-primary">✦</span>
              <span aria-hidden className="kp-star absolute bottom-[4%] left-[13%] z-10 text-3xl text-primary">✧</span>
              <span aria-hidden className="kp-star absolute right-[2%] top-[42%] z-10 text-2xl text-primary">✦</span>
              <div className="absolute left-[3%] top-[3%] h-[63%] w-[43%] -rotate-[9deg] overflow-hidden rounded-lg border-[7px] border-b-[24px] border-white bg-white shadow-xl"><Image src="/personagens/mestre-de-cerimonias.jpg" alt="Animador em uma festa com cenário de gelo" fill priority sizes="220px" className="object-cover"/></div>
              <div className="kp-middle absolute bottom-[2%] left-[27%] z-[3] h-[61%] w-[55%] rotate-[5deg] overflow-hidden rounded-lg border-[8px] border-b-[27px] border-white bg-white shadow-xl"><Image src="/personagens/mario-peach-yoshi.jpg" alt="Mario, Princesa Peach e Yoshi" fill priority sizes="310px" className="object-contain"/></div>
              <div className="absolute right-[2%] top-[15%] z-[2] h-[43%] w-[56%] rotate-[9deg] overflow-hidden rounded-lg border-[6px] border-b-[21px] border-white bg-white shadow-xl"><Image src="/personagens/mamae-noel.jpg" alt="Mamãe Noel e Papai Noel" fill sizes="280px" className="object-contain"/></div>
              <div className="absolute right-[1%] top-0 z-[4] grid size-[64px] rotate-12 place-content-center rounded-full border-4 border-white bg-primary text-center text-xs font-extrabold leading-tight text-white shadow-lg sm:size-24 sm:text-sm"><Sparkles className="mx-auto mb-1 size-5"/> A magia<br/>é real!</div>
            </div>
          </div>
          <svg aria-hidden="true" className="absolute bottom-[-1px] left-0 h-8 w-full sm:h-12" viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0 40Q180 90 360 40T720 40T1080 40T1440 40V80H0Z" fill="white"/></svg>
        </section>
        <section className={wrap+" py-10 text-center sm:py-16"}>
          <div className={eyebrow}>DESDE 2022</div>
          <h2 className={title}>Grandes personagens,<br/> grandes momentos.</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground/75 sm:text-base">Conheça os personagens da Kpersonagens e encontre os favoritos para a sua festa.</p>
        </section>
        <section id="personagens" className="rounded-t-[32px] bg-[#f3f6ff] py-12 sm:py-20">
          <div className={wrap}>
            <div className="text-center"><div className={eyebrow}><Heart size={15}/> ESCOLHA SEUS FAVORITOS</div><h2 className={title}>Quem vem para a festa?</h2><p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground/75 sm:text-base">Selecione quantos personagens quiser. Depois, envie seu pedido de orçamento pelo WhatsApp.</p></div>
            <div className="my-6 flex flex-wrap justify-center gap-2" aria-label="Filtrar personagens">{["Todos","Individuais","Grupos"].map(f=><button key={f} aria-pressed={f===filter} onClick={()=>setFilter(f)} className={"rounded-full border border-primary px-4 py-2 text-xs font-bold sm:text-sm "+(filter===f?"bg-primary text-white":"bg-white text-primary")}>{f}</button>)}</div>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {items.map(p=>{const active=selected.includes(p.nome);return <article key={p.arquivo} className={"kp-card flex min-w-0 flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-[0_4px_14px_#163e9810] "+(active?"border-primary":"border-white")}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[13px] bg-secondary"><Image src={"/personagens/"+p.arquivo} alt={p.nome} fill sizes="(max-width: 767px) 46vw, (max-width: 1023px) 31vw, 270px" className={"transition-transform duration-300 "+(p.grupo?"object-contain":"object-cover")} style={{objectPosition:p.posicao||"center"}}/>
                {active&&<span className="kp-selected absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-primary text-white shadow"><Check size={18}/></span>}</div>
                <div className="flex flex-1 flex-col p-2.5 sm:p-4"><h3 className="break-words font-display text-[17px] font-bold leading-tight text-[#17377e] sm:text-xl">{p.nome}</h3><p className="mb-3 mt-1 text-[10px] font-medium text-primary sm:text-xs">{p.grupo?"Grupo de personagens":"Personagem"}</p>
                <button aria-pressed={active} onClick={()=>toggle(p.nome)} className={"mt-auto flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border-2 border-primary px-1 py-2 text-[12px] font-bold transition sm:text-sm "+(active?"bg-primary text-white":"bg-white text-primary hover:bg-secondary")}>{active?<Check size={15}/>:<Heart size={15}/>} {active?"Selecionado":p.grupo?"Quero esses":"Quero esse"}</button></div>
              </article>})}
            </div>
            <div className="mt-8 text-center"><ShinyButton onClick={budget} effects={effects}><MessageCircle size={20}/> Pedir orçamento{selected.length>0&&" ("+selected.length+")"}</ShinyButton><p aria-live="polite" className="mt-3 text-xs text-foreground/70">{selected.length ? selected.length+" opção(ões) selecionada(s)" : "Escolha seus favoritos ou consulte a equipe."}</p></div>
          </div>
        </section>
        <section id="como-funciona" className={wrap+" py-14 sm:py-20"}>
          <div className="mb-7 text-center"><div className={eyebrow}>SIMPLES ASSIM</div><h2 className={title}>Como funciona?</h2></div>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-5">{[{Icon:Heart,t:"Escolha seus favoritos",d:"Explore o catálogo e selecione os personagens."},{Icon:CalendarDays,t:"Conte sobre sua festa",d:"Informe a data, o local e os detalhes do evento."},{Icon:MessageCircle,t:"Converse pelo WhatsApp",d:"Envie o pedido e consulte valores e disponibilidade."}].map(({Icon,t,d},i)=><article key={t} className="rounded-2xl border border-primary/10 bg-[#f3f6ff] p-5 sm:p-7"><div className="mb-4 flex items-center justify-between text-primary"><span className="grid size-11 place-items-center rounded-xl bg-white"><Icon size={23}/></span><span className="font-display text-2xl font-bold text-primary/40">0{i+1}</span></div><h3 className="font-display text-2xl font-bold leading-tight text-primary">{t}</h3><p className="mt-2 text-sm leading-relaxed text-foreground/75">{d}</p></article>)}</div>
        </section>
        <section id="faq" className="kp-dots bg-[#f3f6ff] py-14 sm:py-20"><div className="mx-auto max-w-3xl px-4 sm:px-6"><div className="mb-7 text-center"><div className={eyebrow}>TIRE SUAS DÚVIDAS</div><h2 className={title}>Perguntas frequentes</h2></div><div className="grid gap-3">{perguntas.map(([q,a])=><details key={q} className="rounded-2xl border border-primary/10 bg-white"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 text-sm font-bold text-[#17377e] sm:text-base">{q}<ChevronDown className="kp-chevron shrink-0 transition-transform" size={20}/></summary><p className="px-5 pb-5 text-sm leading-relaxed text-foreground/80">{a}</p></details>)}</div></div></section>
        <section id="contato" className={wrap+" py-14 sm:py-20"}>
          <div className="mb-6 text-center"><div className={eyebrow}><MapPin size={15}/> JOINVILLE / SC</div><h2 className={title}>Onde nos encontrar</h2><p className="mt-3 text-sm text-foreground/75">{endereco}</p></div>
          <iframe title="Localização da Kpersonagens" src={mapa+"&output=embed"} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[280px] w-full rounded-2xl border-0 bg-secondary sm:h-[360px]"/>
          <a className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary" href={mapa} target="_blank" rel="noreferrer">Abrir no Google Maps <ArrowUpRight size={16}/></a>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"><button onClick={budget} className="grid justify-items-start gap-2 rounded-2xl bg-secondary p-4 text-left text-primary"><MessageCircle size={23}/><b>WhatsApp</b><span className="text-xs text-foreground">+55 47 9790-5314</span></button><a href={instagram} target="_blank" rel="noreferrer" className="grid gap-2 rounded-2xl bg-secondary p-4 text-primary"><Instagram size={23}/><b>Instagram</b><span className="text-xs text-foreground">@kpersonagens</span></a><a href="mailto:keilahana50@gmail.com" className="col-span-2 grid gap-2 break-all rounded-2xl bg-secondary p-4 text-primary sm:col-span-1"><Mail size={23}/><b>E-mail</b><span className="text-xs text-foreground">keilahana50@gmail.com</span></a></div>
        </section>
      </main>
      <Footer02 onBudget={budget} effects={effects} />
      <div className="fixed bottom-4 right-4 z-40 grid gap-2.5">
        <a href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full bg-primary text-white shadow-lg"><Instagram size={22}/></a>
        <button onClick={budget} aria-label="Abrir formulário de orçamento" className="relative grid size-14 place-items-center rounded-full bg-[#168348] text-white shadow-lg"><MessageCircle size={28}/>{selected.length>0&&<span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full border-2 border-[#168348] bg-white text-xs font-extrabold text-primary">{selected.length}</span>}</button>
      </div>
      <button onClick={()=>setEffects(!effects)} aria-pressed={effects} className="fixed bottom-4 left-3 z-40 flex items-center gap-1 rounded-full border border-primary/20 bg-white px-3 py-2 text-[11px] font-bold text-primary shadow-md"><Sparkles size={14}/> Efeitos {effects?"ligados":"desligados"}</button>
      <dialog ref={dialog} onClose={()=>setOpened(false)} onClick={e=>{if(e.target===e.currentTarget) close();}} aria-labelledby="budget-title" className="kp-dialog fixed inset-0 m-auto max-h-[90dvh] w-[min(94%,510px)] overflow-y-auto rounded-3xl border-0 bg-white p-0 text-foreground shadow-2xl">
        <div className="relative p-5 sm:p-8"><button onClick={close} aria-label="Fechar formulário" className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-secondary text-primary"><X size={20}/></button><div className={eyebrow}>VAMOS PLANEJAR?</div><h2 id="budget-title" className="font-display text-4xl font-bold text-primary">Pedir orçamento</h2><p className="mt-1 text-sm">Conte um pouco sobre a sua festa.</p>
        <div className="my-4 flex flex-wrap gap-2 rounded-xl bg-[#f3f6ff] p-3"><b className="w-full text-sm text-primary">Seus personagens</b>{selected.length?selected.map(s=><button key={s} onClick={()=>toggle(s)} className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-white px-2 py-1.5 text-xs font-semibold text-primary">{s}<X size={13}/></button>):<p className="text-xs">Nenhum selecionado. Você também pode consultar as opções.</p>}</div>
        <form onSubmit={send} className="grid gap-4">{[{label:"Nome do responsável",name:"nome",type:"text",placeholder:"Seu nome"},{label:"Data da festa",name:"data",type:"date",placeholder:""},{label:"Cidade / bairro",name:"local",type:"text",placeholder:"Onde será a festa?"}].map(f=><label key={f.name} className="grid gap-1.5 text-sm font-semibold">{f.label}<input name={f.name} type={f.type} placeholder={f.placeholder} required className="min-h-12 w-full min-w-0 rounded-xl border border-primary/25 bg-white px-3 py-2 font-normal"/></label>)}<label className="grid gap-1.5 text-sm font-semibold">Observações (opcional)<textarea name="obs" rows={3} className="rounded-xl border border-primary/25 p-3 font-normal" placeholder="Conte mais sobre o evento"/></label><ShinyButton type="submit" effects={effects}><MessageCircle size={19}/> Enviar pelo WhatsApp</ShinyButton></form></div>
      </dialog>
    </div>
  );
}
