import { FormularioPedido } from "@/components/site/formulario-pedido";

export function EscolhaPersonagem() {
  return (
    <section
      id="orcamento"
      aria-labelledby="titulo-orcamento"
      className="bg-secondary py-16 sm:py-24"
    >
      <div className="mx-auto max-w-xl px-5">
        <h2
          id="titulo-orcamento"
          className="font-display text-3xl font-bold text-primary sm:text-5xl"
        >
          Escolha seu personagem
        </h2>
        <FormularioPedido />
      </div>
    </section>
  );
}
