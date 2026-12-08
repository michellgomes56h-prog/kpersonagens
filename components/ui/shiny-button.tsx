"use client";

/*
 * Adaptado do componente "shiny-button" (MIT License) de Hirael.
 * Alterações para a Kpersonagens: virou um link (<a>) que abre o WhatsApp,
 * tamanho reduzido (padding 0.875rem 1.75rem, fonte 1rem), cores derivadas de
 * #1E4DB7 (sem preto nem amarelo) e respeito a prefers-reduced-motion.
 */

import * as React from "react";

import { cn } from "@/lib/utils";

type ShinyButtonProps = React.ComponentProps<"a">;

export function ShinyButton({ className, children, ...props }: ShinyButtonProps) {
  return (
    <>
      <a
        target="_blank"
        rel="noopener noreferrer"
        className={cn("shiny-cta", className)}
        {...props}
      >
        <span className="shiny-cta__texto">{children}</span>
      </a>

      <style jsx global>{`
        @property --shiny-angulo {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }

        .shiny-cta {
          --azul: #1e4db7;
          --azul-escuro: #153a8c;
          --azul-claro: #8ea6db;
          --azul-brilho: #dce5f7;

          position: relative;
          isolation: isolate;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 0.875rem 1.75rem;
          font-size: 1rem;
          line-height: 1.25;
          font-weight: 600;
          color: #ffffff;
          text-decoration: none;
          border: 2px solid transparent;
          border-radius: 9999px;
          background:
            linear-gradient(var(--azul), var(--azul)) padding-box,
            conic-gradient(
                from var(--shiny-angulo),
                var(--azul-escuro) 0%,
                var(--azul) 25%,
                var(--azul-claro) 40%,
                #ffffff 50%,
                var(--azul-claro) 60%,
                var(--azul) 75%,
                var(--azul-escuro) 100%
              )
              border-box;
          animation: shiny-giro 4s linear infinite;
          transition: transform 200ms ease;
        }

        /* brilho que atravessa o botão */
        .shiny-cta::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            110deg,
            transparent 35%,
            rgba(255, 255, 255, 0.28) 50%,
            transparent 65%
          );
          background-size: 250% 100%;
          background-position: 120% 0;
          animation: shiny-brilho 3.2s ease-in-out infinite;
        }

        .shiny-cta__texto {
          position: relative;
        }

        .shiny-cta:hover {
          transform: translateY(-1px);
        }
        .shiny-cta:active {
          transform: translateY(0);
        }

        @keyframes shiny-giro {
          to {
            --shiny-angulo: 360deg;
          }
        }
        @keyframes shiny-brilho {
          0% {
            background-position: 120% 0;
          }
          60%,
          100% {
            background-position: -40% 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .shiny-cta,
          .shiny-cta::after {
            animation: none;
          }
          .shiny-cta {
            transition: none;
          }
          .shiny-cta:hover {
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
