#!/usr/bin/env node
// @ADR-0015 @ADR-0019 @ADR-0023
// Verificação genérica das docs (ADR 0015). Sem dependências; Node >= 18.
// Uso: node scripts/check.mjs [--ignore dir1,dir2]   (executar na raiz do projeto)
import fs from "node:fs";
import path from "node:path";
import { execSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { semGitHerdado, lerAdrs } from "./lib.mjs";

semGitHerdado();

const root = process.cwd();
const ignoreArg = process.argv.indexOf("--ignore");
const SKIP = new Set(["node_modules", ".git", "var", "dist", "build", ".next", "docs(example)",
  ...(ignoreArg > 0 ? process.argv[ignoreArg + 1].split(",") : [])]);
const errors = [];
const warns = [];
const rel = (p) => path.relative(root, p) || ".";
const fail = (f, m) => errors.push(`${rel(f)}: ${m}`);

// docs/history/ preserva texto original: só os INDEX.md são verificados.
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP.has(e.name)) walk(p, out);
    } else if (e.name.endsWith(".md")) {
      const archived = rel(p).startsWith(`docs${path.sep}history${path.sep}`) && e.name !== "INDEX.md";
      if (!archived) out.push(p);
    }
  }
  return out;
}

const stripBlocos = (s) => s.replace(/```[\s\S]*?```/g, "");
const stripCode = (s) => stripBlocos(s).replace(/`[^`\n]*`/g, "");
// como no GitHub: o link vira o seu texto (menos dentro de código, que fica como está); fora do código,
// o _ só sai quando faz par de ênfase (_assim_), não em nomes como user_name ou _private
const slug = (h) => h.replace(/(`[^`]*`)|\[((?:`[^`]*`|[^\]`])*)\]\([^)]*\)/g, (m, codigo, texto) => codigo ?? texto).split(/(`[^`]*`)/)
  .map((p, i) => (i % 2 ? p.slice(1, -1) : p.replace(/(?<![\p{L}\p{N}_])(_{1,2})(?![\s_])(.*?[^\s_])\1(?![\p{L}\p{N}_])/gu, "$2"))).join("")
  .toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
const anchorCache = new Map();
function anchors(file) {
  if (!anchorCache.has(file)) {
    const seen = new Map();
    const set = new Set();
    for (const m of stripBlocos(fs.readFileSync(file, "utf8")).matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)) {
      const s = slug(m[1]);
      const n = seen.get(s) ?? 0;
      seen.set(s, n + 1);
      set.add(n ? `${s}-${n}` : s);
    }
    anchorCache.set(file, set);
  }
  return anchorCache.get(file);
}

// 1. Links relativos, âncoras e wikilinks
const files = walk(root);
for (const f of files) {
  const text = stripCode(fs.readFileSync(f, "utf8"));
  if (/\[\[[^\]\n]+\]\]/.test(text)) fail(f, "contém [[wikilink]] (use link Markdown relativo — ADR 0013)");
  for (const m of text.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    const href = decodeURIComponent(m[1]);
    if (/^[a-z][a-z0-9+.-]*:/i.test(href)) continue;
    const [p, frag = ""] = href.split("#");
    const target = p ? path.resolve(path.dirname(f), p) : f;
    if (!fs.existsSync(target)) { fail(f, `link quebrado → ${href}`); continue; }
    if (frag && !/^L\d+/.test(frag) && target.endsWith(".md") && !anchors(target).has(frag)) {
      fail(f, `âncora inexistente → ${href}`);
    }
  }
}

// 2 e 3. ADRs, itens do ROADMAP, IDs e documentos gerados: validados por views.mjs (seção 5)

// 4. Versão: package.json × topo do CHANGELOG; tag ausente = aviso
const changelog = path.join(root, "docs/CHANGELOG.md");
const top = fs.existsSync(changelog) ? /^## \[(\d+\.\d+\.\d+)\]/m.exec(fs.readFileSync(changelog, "utf8"))?.[1] : undefined;
if (top) {
  const manifests = [path.join(root, "package.json")];
  const pk = path.join(root, "packages");
  if (fs.existsSync(pk)) for (const d of fs.readdirSync(pk)) manifests.push(path.join(pk, d, "package.json"));
  for (const m of manifests.filter(fs.existsSync)) {
    const v = JSON.parse(fs.readFileSync(m, "utf8")).version;
    if (v && v !== top) fail(m, `versão ${v} difere do topo do CHANGELOG (${top})`);
  }
  try {
    if (!execSync(`git tag --list v${top}`, { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim()) {
      warns.push(`tag v${top} não existe (criar no release: git tag -a v${top} -m "Release ${top}")`);
    }
  } catch { /* sem git: ignora */ }
}

// 5. Documentos gerados em dia e fontes válidas (ADRs, itens, IDs únicos)
const views = fileURLToPath(new URL("views.mjs", import.meta.url));
if (fs.existsSync(path.join(root, "docs"))) {
  const r = spawnSync(process.execPath, [views, "--check"], { cwd: root, encoding: "utf8" });
  if (r.error || r.status !== 0) for (const l of (r.error?.message ?? r.stderr).trim().split("\n")) fail(path.join(root, "docs"), l);
}
const pastaItens = path.join(root, "docs/roadmap");
if (fs.existsSync(pastaItens)) for (const n of fs.readdirSync(pastaItens)) {
  const kb = fs.statSync(path.join(pastaItens, n)).size / 1024;
  if (kb > 20) warns.push(`docs/roadmap/${n} com ${Math.round(kb)} KB: deixe só o que falta; evidência vai para docs/field-notes/`);
}

// 6. Rastreabilidade código↔docs (ADR 0012)
const tags = fileURLToPath(new URL("tags.mjs", import.meta.url));
if (fs.existsSync(tags)) {
  const r = spawnSync(process.execPath, [tags], { cwd: root, encoding: "utf8" });
  if (r.error || r.status !== 0) for (const l of (r.error?.message ?? r.stderr).trim().split("\n")) fail(root, l);
}

// 7. Hooks versionados ativos neste clone
if (fs.existsSync(path.join(root, ".githooks")) && fs.existsSync(path.join(root, ".git"))) {
  const r = spawnSync("git", ["config", "core.hooksPath"], { cwd: root, encoding: "utf8" });
  if (r.stdout?.trim() !== ".githooks") warns.push("hooks não ativados neste clone: rode git config core.hooksPath .githooks");
}

// 8. Testes do projeto: quem tem código em src/ declara scripts/test.mjs
const temArquivo = (d) => fs.existsSync(d) && fs.readdirSync(d, { withFileTypes: true }).some((e) => (e.isDirectory() ? temArquivo(path.join(d, e.name)) : !e.name.startsWith(".")));
const teste = path.join(root, "scripts/test.mjs");
if (fs.existsSync(teste)) {
  const r = spawnSync(process.execPath, [teste], { cwd: root, stdio: "inherit" });
  if (r.status !== 0) fail(teste, `testes do projeto falharam (status ${r.status ?? r.signal})`);
} else if (temArquivo(path.join(root, "src"))) fail(path.join(root, "src"), "há código sem testes declarados: crie scripts/test.mjs (roda os testes da linguagem do projeto)");

// 9. Código nasce estruturado (ADR 0023): com código em src/, a stack e as camadas estão numa ADR de arquitetura aceita
if (temArquivo(path.join(root, "src")) && !lerAdrs(root).some((a) => a.status === "accepted" && a.dominio === "architecture")) {
  fail(path.join(root, "src"), "há código sem ADR de arquitetura aceita: registre a stack, as camadas e a regra de dependência numa ADR `architecture` (seção Código do AGENTS.md)");
}

for (const w of warns) console.warn(`aviso: ${w}`);
if (errors.length) {
  console.error(errors.map((e) => `erro: ${e}`).join("\n"));
  console.error(`\n✘ check das docs falhou (${errors.length})`);
  process.exit(1);
}
console.log(`✔ check das docs ok (${files.length} arquivos .md)`);
