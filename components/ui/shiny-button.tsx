"use client";
// Adaptado do Shiny Button fornecido para a identidade da Kpersonagens.
import type React from "react";
import { cn } from "@/lib/utils";
type Shared = { children: React.ReactNode; className?: string; effects?: boolean };
type Props = Shared & ({href:string;onClick?:never;type?:never}|{href?:never;onClick?:()=>void;type?:"button"|"submit"|"reset"});
export function ShinyButton({children,className,effects=true,href,onClick,type="button"}: Props) {
 const classes=cn("shiny-cta",!effects&&"shiny-static",className);
 const inner=<span className="shiny-content">{children}</span>;
 return <>{href ? <a href={href} className={classes} target={href.startsWith("https://wa.me/")?"_blank":undefined} rel="noopener noreferrer">{inner}</a> : <button type={type} className={classes} onClick={onClick}>{inner}</button>}
 <style jsx global>{`
 @property --kp-gradient-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
 .shiny-cta {position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;min-height:48px;overflow:hidden;cursor:pointer;outline-offset:4px;border:2px solid transparent;border-radius:999px;padding:.8rem 1.25rem;color:#fff;font-size:.875rem;font-weight:700;line-height:1.25;text-decoration:none;background:linear-gradient(#1e4db7,#1e4db7) padding-box,conic-gradient(from var(--kp-gradient-angle),#153a8c 0%,#1e4db7 35%,#b7d0ff 46%,#fff 50%,#b7d0ff 54%,#1e4db7 65%,#153a8c 100%) border-box;box-shadow:0 4px 0 #153a8c;animation:kp-shiny-turn 3s linear infinite;transition:transform .2s ease,box-shadow .2s ease}
 .shiny-cta::before {content:"";pointer-events:none;position:absolute;inset:2px;border-radius:inherit;background:radial-gradient(circle,#ffffff55 .65px,transparent .8px);background-size:5px 5px;mask-image:linear-gradient(120deg,transparent 10%,#000 50%,transparent 90%);opacity:.15;z-index:-1}
 .shiny-cta::after {content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;background:linear-gradient(115deg,transparent 38%,#ffffff44 50%,transparent 62%);background-size:250% 100%;background-position:120% 0;animation:kp-shiny-sweep 3s ease-in-out infinite}
 .shiny-content{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:.5rem}
 .shiny-cta:hover{transform:translateY(-2px);box-shadow:0 6px 0 #153a8c}
 .shiny-cta:active{transform:translateY(1px);box-shadow:0 2px 0 #153a8c}
 @keyframes kp-shiny-turn{to{--kp-gradient-angle:360deg}}
 @keyframes kp-shiny-sweep{0%{background-position:120% 0}65%,100%{background-position:-40% 0}}
 .shiny-static,.shiny-static::after{animation:none!important}
 .shiny-static::after{opacity:0}
 @media(prefers-reduced-motion:reduce){.shiny-cta,.shiny-cta::after{animation:none!important;transition:none!important}.shiny-cta::after{opacity:0}}
 `}</style></>;
}
