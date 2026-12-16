"use client";

import { useEffect } from "react";

export function Redirecionar({ para }: { para: string }) {
  useEffect(() => {
    window.location.replace(para);
  }, [para]);

  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <p className="font-display text-xl font-semibold text-primary">
        Abrindo a Kpersonagens...{" "}
        <a href={para} className="underline">
          Se não abrir, toque aqui
        </a>
      </p>
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=${para}`} />
      </noscript>
    </main>
  );
}
