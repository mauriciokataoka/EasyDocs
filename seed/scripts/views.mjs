#!/usr/bin/env node
// @ADR-0019
// Gera docs/PRD.md (resumos das ADRs), docs/adr/INDEX.md, docs/ROADMAP.md e docs/history/roadmap/INDEX.md,
// e arquiva itens encerrados. Sem dependências; Node >= 18.
// Uso: node scripts/views.mjs [--check]   (na raiz do projeto; --check não escreve, só reprova)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { STATUS, DOMINIOS, ESTADOS, ENCERRADOS, ler, campo, lerAdrs, lerItens } from "./lib.mjs";

const root = fs.realpathSync(process.cwd());
const so = process.argv.includes("--check");
const docs = path.join(root, "docs");
const RESUMO_MAX = 800;
const erros = [];
const rel = (f) => path.relative(root, f).split(path.sep).join("/");
// caminho do próprio script visto da raiz (num projeto gerado é scripts/views.mjs; no EasyDocs, seed/scripts/)
const proprio = rel(fileURLToPath(import.meta.url));
const EU = proprio.startsWith("..") || path.isAbsolute(proprio) ? "scripts/views.mjs" : proprio;
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
// links relativos escritos a partir de `de` passam a valer a partir de `para`
const rebase = (md, de, para, arquivo) => (arquivo ? md.replace(/\]\(#/g, `](${path.basename(arquivo)}#`) : md).replace(/\]\(([^)\s#]+)(#[^)\s]*)?\)/g, (m, p, h = "") =>
  /^([a-z][a-z0-9+.-]*:|\/)/i.test(p) ? m : `](${path.relative(para, path.resolve(de, p)).split(path.sep).join("/")}${h})`);
const celula = (s) => s.replace(/\|/g, "\\|");
const aviso = (fonte) => `> Arquivo gerado por \`${EU}\` a partir das fontes: ${fonte}. **Não edite**: altere a fonte e rode \`node ${EU}\`.`;

function gravar(f, conteudo) {
  const atual = fs.existsSync(f) ? ler(f) : null;
  if (atual === conteudo) return;
  if (so) erros.push(`${rel(f)} desatualizado — rode: node ${EU}`);
  else { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, conteudo); console.log(`gerado ${rel(f)}`); }
}

// Nome fora do padrão seria ignorado em silêncio: reprova
const PADRAO = [["docs/adr", /^\d{4}-[^\s()]+\.md$/, "NNNN-titulo.md"], ["docs/roadmap", /^R-\d+-[^\s()]+\.md$/, "R-NNN-titulo.md"], ["docs/history/roadmap", /^R-\d+-[^\s()]+\.md$/, "R-NNN-titulo.md"]];
for (const [pasta, re, forma] of PADRAO) {
  const dir = path.join(root, pasta);
  if (fs.existsSync(dir)) for (const n of fs.readdirSync(dir)) if (n.endsWith(".md") && n !== "INDEX.md" && !re.test(n)) erros.push(`${pasta}/${n}: nome fora do padrão ${forma} (sem espaços nem parênteses)`);
}

// ADRs → PRD e índice
const adrs = lerAdrs(root);
for (const a of adrs) {
  if (!STATUS.includes(a.status)) erros.push(`${rel(a.f)}: Status ausente ou inválido (${STATUS.join(" | ")})`);
  if (!Object.hasOwn(DOMINIOS, a.dominio)) erros.push(`${rel(a.f)}: Domínio ausente ou inválido (${Object.keys(DOMINIOS).join(" | ")})`);
  if (a.status === "accepted" && !a.resumo) erros.push(`${rel(a.f)}: ADR aceita sem a seção "## Resumo"`);
  if (a.resumo.length > RESUMO_MAX) erros.push(`${rel(a.f)}: Resumo com ${a.resumo.length} caracteres (máximo ${RESUMO_MAX})`);
  if (/^#/m.test(a.resumo)) erros.push(`${rel(a.f)}: o Resumo não pode ter títulos`);
}
for (const id of new Set(adrs.map((a) => a.id))) {
  const iguais = adrs.filter((a) => a.id === id);
  if (iguais.length > 1) erros.push(`ADR ${id} duplicada (${iguais.map((a) => a.n).join(", ")}) — renumere a mais nova`);
}
const bloco = (a) => `### ADR-${a.id} — ${a.titulo}\n\n${rebase(a.resumo, path.dirname(a.f), docs, a.f)}\n\nDecisão completa: [ADR-${a.id}](adr/${a.n})\n`;
const aceitas = Object.entries(DOMINIOS).map(([d, nome]) => {
  const l = adrs.filter((a) => a.status === "accepted" && a.dominio === d);
  return `## ${nome}\n\n${l.length ? l.map(bloco).join("\n") : "_Nenhuma decisão aceita ainda._\n"}`;
}).join("\n");
const abertas = adrs.filter((a) => a.status === "proposed").map((a) => `- [ADR-${a.id}](adr/${a.n}) — ${a.titulo} (${a.dominio})`).join("\n");

// ROADMAP: valida e arquiva encerrados
const pAtivos = path.join(docs, "roadmap"), pHist = path.join(docs, "history/roadmap");
for (const i of lerItens(root, "docs/roadmap")) {
  const antes = erros.length;
  if (!ESTADOS.includes(i.estado)) { erros.push(`${rel(i.f)}: Estado "${i.estado}" inválido (${ESTADOS.join(" | ")})`); continue; }
  for (const s of ["Objetivo", "Escopo", "Validação"]) if (!new RegExp(`^## ${s}`, "m").test(i.texto)) erros.push(`${rel(i.f)}: falta a seção "## ${s}"`);
  if (i.prioridade && !/^[1-9]\d*$/.test(i.prioridade)) erros.push(`${rel(i.f)}: Prioridade "${i.prioridade}" inválida (inteiro a partir de 1, ou vazia)`);
  if (!ENCERRADOS.includes(i.estado) || erros.length > antes) continue; // com erro não arquiva: sumiria da validação
  if (so) { erros.push(`${rel(i.f)}: item ${i.estado} ainda no ROADMAP — rode: node ${EU}`); continue; }
  const destino = path.join(pHist, i.n);
  if (fs.existsSync(destino)) { erros.push(`${rel(destino)} já existe — ${i.id} não pode ser reutilizado`); continue; }
  let t = rebase(i.texto, pAtivos, pHist);
  if (!campo(t, "Data")) t = t.replace(/^- Estado:.*$/m, (m) => `${m}\n- Data: ${hoje()}`);
  fs.mkdirSync(pHist, { recursive: true });
  fs.writeFileSync(destino, t);
  fs.rmSync(i.f);
  console.log(`arquivado ${i.id} → ${rel(destino)}`);
}
const ativos = lerItens(root, "docs/roadmap");
const arquivados = lerItens(root, "docs/history/roadmap");
const todos = [...ativos, ...arquivados];
for (const id of new Set(todos.map((i) => i.id))) {
  const iguais = todos.filter((i) => i.id === id);
  if (iguais.length > 1) erros.push(`${id} duplicado (${iguais.map((i) => rel(i.f)).join(", ")}) — IDs nunca são reutilizados`);
}

// Documentos gerados
gravar(path.join(docs, "PRD.md"), `# PRD\n\n${aviso("resumos das ADRs aceitas")}\n\n${aceitas}\n## Em aberto\n\n${abertas || "_Nenhuma ADR aguardando decisão._"}\n`);
gravar(path.join(docs, "adr/INDEX.md"), `# Índice de ADRs\n\n${aviso("cada ADR desta pasta")}\n\n| Nº | Título | Domínio | Status |\n|---|---|---|---|\n${adrs.map((a) => `| [${a.id}](${a.n}) | ${celula(a.titulo)} | ${a.dominio} | ${a.status} |\n`).join("")}`);
const num = (i) => Number(i.id.slice(2));
// menor número primeiro; sem prioridade vai para o fim, na ordem do ID
const ordem = (i) => (i.prioridade ? Number(i.prioridade) : Number.MAX_SAFE_INTEGER);
const tabela = (l) => `| ID | Prioridade | Título | Estado | Arquivo |\n|---|---|---|---|---|\n${l.sort((a, b) => ordem(a) - ordem(b) || num(a) - num(b)).map((i) => `| ${i.id} | ${celula(i.prioridade)} | ${celula(i.titulo)} | ${i.estado} | [abrir](roadmap/${i.n}) |\n`).join("")}`;
const abertos = ativos.filter((i) => !ENCERRADOS.includes(i.estado));
const vivos = abertos.filter((i) => i.estado !== "congelado"), gelo = abertos.filter((i) => i.estado === "congelado");
const versoes = [...new Set(vivos.map((i) => i.versao))].sort((a, b) => (!a) - (!b) || a.localeCompare(b, undefined, { numeric: true }));
const corpo = versoes.map((v) => `## ${v || "Sem versão"}\n\n${tabela(vivos.filter((i) => i.versao === v))}`).join("\n") || "_Nenhum afazer aberto._\n";
gravar(path.join(docs, "ROADMAP.md"), `# ROADMAP\n\n${aviso("um arquivo por item em `docs/roadmap/`")} Encerrados: [índice do arquivo](history/roadmap/INDEX.md).\n\n${corpo}${gelo.length ? `\n## Congelado\n\n${tabela(gelo)}` : ""}`);
gravar(path.join(pHist, "INDEX.md"), `# Roadmap arquivado\n\n${aviso("itens encerrados desta pasta")} IDs \`R-NNN\` nunca são reutilizados.\n\n| ID | Título | Estado final | Data | Assunto | Arquivo |\n|---|---|---|---|---|---|\n${arquivados.sort((a, b) => num(a) - num(b)).map((i) => `| ${i.id} | ${celula(i.titulo)} | ${i.estado} | ${i.data} | ${celula(i.assunto)} | [abrir](${i.n}) |\n`).join("")}`);

if (erros.length) { console.error(erros.join("\n")); process.exit(1); }
