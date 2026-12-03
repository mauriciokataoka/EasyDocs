// @ADR-0019
// Leitura comum de ADRs e itens do ROADMAP. Sem dependências; Node >= 18.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

/**
 * Tira do ambiente as variáveis que apontam o git para um repositório (GIT_DIR e afins). Hooks, aliases e
 * `rebase -x` as exportam; herdadas, fariam scripts e testes escreverem no repositório errado. @ADR-0019
 */
export function semGitHerdado(env = process.env) {
  let nomes = [];
  try { nomes = execFileSync("git", ["rev-parse", "--local-env-vars"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).split(/\s+/); } catch { /* sem git: nada a limpar */ }
  // a configuração passada por `git -c` (credencial, url) não aponta repositório: fica
  for (const n of nomes) if (n && !/^GIT_CONFIG_(COUNT|PARAMETERS)$/.test(n)) delete env[n];
}

export const STATUS = ["proposed", "accepted", "rejected", "superseded", "deprecated"];
export const DOMINIOS = { product: "Produto", design: "Design", architecture: "Arquitetura" };
export const ESTADOS = ["planejado", "em implementação", "aguardando validação", "pronto para revisão", "congelado", "concluído", "cancelado", "substituído"];
export const ENCERRADOS = ["concluído", "cancelado", "substituído"];

/** Lê texto com fim de linha normalizado (Windows, macOS e Linux iguais). */
export const ler = (f) => fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
/** Seção `## Nome` (aceita sufixo no título, ex.: `## Decisão (emenda)`; várias são concatenadas). */
export const secao = (texto, nome) => [...texto.matchAll(new RegExp(`^## ${nome}(?![\\p{L}\\p{N}])[^\\n]*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "gmu"))]
  .map((m) => m[1].trim()).filter(Boolean).join("\n\n");
/** Campo `- Nome: valor` do cabeçalho (antes da primeira seção). */
export const campo = (texto, nome) => new RegExp(`^- ${nome}:[ \\t]*(.*)$`, "mi").exec(texto.split(/^## /m)[0])?.[1].trim() ?? "";

const listar = (dir, re) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => re.test(n)).sort() : []);

export function lerAdrs(root) {
  const dir = path.join(root, "docs/adr");
  return listar(dir, /^\d{4}-.+\.md$/).filter((n) => !n.startsWith("0000-")).map((n) => {
    const f = path.join(dir, n), t = ler(f);
    return {
      f, n, id: n.slice(0, 4),
      titulo: (/^# (?:ADR[ -]?)?(?:\d{4}\s*[.—–-]\s*)?(.+)$/m.exec(t)?.[1] ?? n).trim(),
      status: campo(t, "Status").split(/[\s(]/)[0].toLowerCase(),
      dominio: campo(t, "Dom[ií]nio").toLowerCase(),
      resumo: secao(t, "Resumo"),
    };
  });
}

export function lerItens(root, pasta) {
  const dir = path.join(root, pasta);
  return listar(dir, /^R-\d+-.+\.md$/).map((n) => {
    const f = path.join(dir, n), t = ler(f), id = /^R-\d+/.exec(n)[0];
    return {
      f, n, id, texto: t,
      titulo: (/^# (?:R-\d+\s*[—–-]\s*)?(.+)$/m.exec(t)?.[1] ?? n).trim(),
      estado: campo(t, "Estado").toLowerCase(),
      versao: campo(t, "Versão"),
      prioridade: campo(t, "Prioridade"),
      data: campo(t, "Data"),
      assunto: campo(t, "Assunto"),
    };
  });
}
