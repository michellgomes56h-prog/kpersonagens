"use client";

import { useState } from "react";
import { CircleAlert, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, campoBase } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { nomesPersonagens } from "@/data/personagens";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

type Campo = "nome" | "data" | "local" | "personagem";
type Erros = Partial<Record<Campo, string>>;

const MENSAGENS_ERRO: Record<Campo, string> = {
  nome: "Informe o nome do responsável.",
  data: "Informe a data da festa.",
  local: "Informe a cidade ou o bairro.",
  personagem: "Escolha um personagem.",
};

function formatarData(iso: string) {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

export function FormularioPedido() {
  const [erros, setErros] = useState<Erros>({});

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const valor = (k: string) => String(dados.get(k) ?? "").trim();

    const nome = valor("nome");
    const data = valor("data");
    const local = valor("local");
    const personagem = valor("personagem");
    const mensagem = valor("mensagem");

    const novosErros: Erros = {};
    if (!nome) novosErros.nome = MENSAGENS_ERRO.nome;
    if (!data) novosErros.data = MENSAGENS_ERRO.data;
    if (!local) novosErros.local = MENSAGENS_ERRO.local;
    if (!personagem) novosErros.personagem = MENSAGENS_ERRO.personagem;
    setErros(novosErros);

    const primeiro = (Object.keys(novosErros) as Campo[])[0];
    if (primeiro) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus();
      return;
    }

    const linhas = [
      "Olá! Vim pelo site da Kpersonagens e gostaria de pedir um orçamento.",
      "",
      `Responsável: ${nome}`,
      `Data da festa: ${formatarData(data)}`,
      `Cidade/bairro: ${local}`,
      `Personagem: ${personagem}`,
    ];
    if (mensagem) linhas.push(`Mensagem: ${mensagem}`);

    window.open(whatsappUrl(linhas.join("\n")), "_blank", "noopener,noreferrer");
  }

  function limpar(campo: Campo) {
    if (erros[campo]) setErros((atual) => ({ ...atual, [campo]: undefined }));
  }

  return (
    <form onSubmit={enviar} noValidate className="mt-10 grid gap-5 text-left">
      <Linha id="nome" rotulo="Nome do responsável" erro={erros.nome}>
        <Input
          id="nome"
          name="nome"
          type="text"
          autoComplete="name"
          required
          aria-invalid={!!erros.nome}
          aria-describedby={erros.nome ? "erro-nome" : undefined}
          onChange={() => limpar("nome")}
        />
      </Linha>

      <Linha id="data" rotulo="Data da festa" erro={erros.data}>
        <Input
          id="data"
          name="data"
          type="date"
          required
          aria-invalid={!!erros.data}
          aria-describedby={erros.data ? "erro-data" : undefined}
          onChange={() => limpar("data")}
        />
      </Linha>

      <Linha id="local" rotulo="Cidade/bairro" erro={erros.local}>
        <Input
          id="local"
          name="local"
          type="text"
          autoComplete="address-level2"
          required
          aria-invalid={!!erros.local}
          aria-describedby={erros.local ? "erro-local" : undefined}
          onChange={() => limpar("local")}
        />
      </Linha>

      <Linha id="personagem" rotulo="Personagem" erro={erros.personagem}>
        <select
          id="personagem"
          name="personagem"
          required
          defaultValue=""
          aria-invalid={!!erros.personagem}
          aria-describedby={erros.personagem ? "erro-personagem" : undefined}
          onChange={() => limpar("personagem")}
          className={cn(campoBase, "h-12")}
        >
          <option value="" disabled>
            Escolha um personagem
          </option>
          {nomesPersonagens.map((nome) => (
            <option key={nome} value={nome}>
              {nome}
            </option>
          ))}
        </select>
      </Linha>

      <div className="grid gap-2">
        <Label htmlFor="mensagem">
          Mensagem <span className="font-normal">(opcional)</span>
        </Label>
        <Textarea id="mensagem" name="mensagem" rows={4} />
      </div>

      <Button type="submit" className="mt-2 w-full sm:w-auto sm:justify-self-start">
        <MessageCircle className="size-5" aria-hidden="true" />
        Enviar pelo WhatsApp
      </Button>
    </form>
  );
}

function Linha({
  id,
  rotulo,
  erro,
  children,
}: {
  id: string;
  rotulo: string;
  erro?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>
        {rotulo} <span aria-hidden="true">*</span>
        <span className="sr-only"> (obrigatório)</span>
      </Label>
      {children}
      {erro && (
        <p
          id={`erro-${id}`}
          role="alert"
          className="flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {erro}
        </p>
      )}
    </div>
  );
}
