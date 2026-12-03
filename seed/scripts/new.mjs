#!/usr/bin/env node
// @ADR-0019
// Cria uma ADR ou um item do ROADMAP RESERVANDO o número no remoto: parte de origin/main num worktree
// temporário, commita e dá push; se outro agente chegou antes, tenta o número seguinte. Sem dependências.
// Uso: node scripts/new.mjs adr|item "Título"
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { lerAdrs, lerItens, semGitHerdado } from "./lib.mjs";

semGitHerdado();
// de uma subpasta, vale a raiz do repositório
const root = (() => { try { return path.resolve(execFileSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim()); } catch { return process.cwd(); } })();
const [tipo, titulo] = process.argv.slice(2);
const die = (m) => { console.error(`✘ new: ${m}`); process.exit(1); };
process.on("uncaughtException", (e) => die(String(e.stderr || e.message).trim()));
if (!["adr", "item"].includes(tipo) || !titulo?.trim()) die('uso: node scripts/new.mjs adr|item "Título"');
if (/[\[\]\n]/.test(titulo)) die("o título não pode ter colchetes (viraria link ou wikilink) nem quebra de linha");
const git = (cwd, ...a) => execFileSync("git", a, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const tenta = (cwd, ...a) => { try { return git(cwd, ...a); } catch { return null; } };
const slug = titulo.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "sem-titulo";
const views = fileURLToPath(new URL("views.mjs", import.meta.url));

// caminho dos scripts visto da raiz; na reserva roda-se a cópia do worktree temporário, para os gerados citarem esse caminho
const relViews = path.relative(fs.realpathSync(root), views);
const dentro = !relViews.startsWith("..") && !path.isAbsolute(relViews);
const comando = `node ${dentro ? relViews.split(path.sep).join("/") : "scripts/views.mjs"}`;

function criar(dir) {
  const proprio = dentro && fs.existsSync(path.join(dir, relViews)) ? path.join(dir, relViews) : views;
  const maior = (l) => Math.max(0, ...l.map((x) => Number(x.id.replace(/\D/g, ""))));
  let id, arq, texto;
  if (tipo === "adr") {
    const n = String(maior(lerAdrs(dir)) + 1).padStart(4, "0");
    id = `ADR-${n}`; arq = `docs/adr/${n}-${slug}.md`;
    texto = `# ${n} — ${titulo}\n\n- Status: proposed\n- Domínio: product\n\n## Contexto\n\n## Decisão\n\n## Alternativas\n\n## Consequências\n\n## Revisões\n\n## Resumo\n`;
  } else {
    id = `R-${String(maior([...lerItens(dir, "docs/roadmap"), ...lerItens(dir, "docs/history/roadmap")]) + 1).padStart(3, "0")}`;
    arq = `docs/roadmap/${id}-${slug}.md`;
    texto = `# ${id} — ${titulo}\n\n- Estado: planejado\n- Versão:\n- Prioridade:\n- Assunto:\n\n## Objetivo\n\n## Escopo\n\n## Validação\n\n## Percurso\n`;
  }
  fs.mkdirSync(path.dirname(path.join(dir, arq)), { recursive: true });
  fs.writeFileSync(path.join(dir, arq), texto);
  try { execFileSync(process.execPath, [proprio], { cwd: fs.realpathSync(dir), stdio: "pipe" }); }
  catch (e) { throw new Error(`os documentos têm erro; corrija antes de reservar:\n${e.stderr}`); }
  return { id, arq };
}

if (tenta(root, "remote", "get-url", "origin") === null) {
  const { id, arq } = criar(root);
  console.log(`✔ ${id} criado em ${arq} (sem remoto: número não reservado; commite)`);
  process.exit(0);
}
const TENTATIVAS = 20;
const espera = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
for (let i = 1; i <= TENTATIVAS; i++) {
  if (tenta(root, "fetch", "-q", "origin", "main") === null) {
    git(root, "ls-remote", "origin"); // remoto inacessível: mostra o erro do git
    throw new Error("o remoto ainda não tem a branch main: envie primeiro (git push -u origin main)");
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "new-"));
  let feito = null;
  try {
    git(root, "worktree", "add", "-q", "--detach", tmp, "origin/main");
    const novo = criar(tmp); // views.mjs valida os documentos do próprio commit de reserva
    git(tmp, "add", "-A", "docs");
    git(tmp, "commit", "-qm", `docs(${tipo === "adr" ? "adr" : "roadmap"}): reserva ${novo.id}`);
    const sha = git(tmp, "rev-parse", "HEAD");
    try {
      // push a partir da raiz (remoto em caminho relativo não valeria no worktree temporário). O pre-push
      // reconhece RESERVA_DOCS: o commit só tem docs já validadas e a árvore local em andamento não entra nele.
      execFileSync("git", ["push", "-q", "origin", `${sha}:refs/heads/main`], { cwd: root, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, RESERVA_DOCS: "1" } });
      feito = novo;
    } catch (e) {
      if (!/\[rejected\]|non-fast-forward|fetch first|cannot lock ref|failed to update ref|incorrect old value|unable to migrate objects/i.test(String(e.stderr))) throw new Error(`push da reserva recusado:\n${e.stderr}`);
    }
  } finally {
    tenta(root, "worktree", "remove", "--force", tmp);
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  if (feito) {
    git(root, "fetch", "-q", "origin", "main");
    let como = `\n  traga para a sua branch: git merge origin/main -m "chore(merge): main" (conflito em arquivo gerado: resolva as fontes, rode ${comando} e git add)`;
    if (git(root, "branch", "--show-current") === "main") {
      como = tenta(root, "merge", "-q", "--ff-only", "origin/main") !== null ? ""
        : `\n  a sua main não avançou (mudanças locais ou commits próprios): commite o que é seu e rode git pull --rebase (conflito em arquivo gerado: resolva as fontes, rode ${comando} e git add)`;
    }
    console.log(`✔ ${feito.id} reservado em origin/main: ${feito.arq}${como}`);
    process.exit(0);
  }
  espera(Math.floor(Math.random() * 150 * i) + 50);
}
die(`não consegui reservar o número depois de ${TENTATIVAS} tentativas`);
