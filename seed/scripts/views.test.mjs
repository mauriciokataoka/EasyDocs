// @ADR-0019
// Regressão do views.mjs e do new.mjs: PRD só com resumos de ADRs aceitas; arquivamento automático; reserva de números.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { semGitHerdado } from "./lib.mjs";
import { spawn, spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const script = (n) => fileURLToPath(new URL(n, import.meta.url));
semGitHerdado();
// os testes montam o próprio git: configuração de `git -c` de quem os chamou não entra
delete process.env.GIT_CONFIG_PARAMETERS;
delete process.env.GIT_CONFIG_COUNT;
const env = { ...process.env, GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t" };
function projeto() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "views-"));
  const put = (f, t) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); };
  const get = (f) => fs.readFileSync(path.join(dir, f), "utf8");
  const run = (...a) => spawnSync(process.execPath, [script("views.mjs"), ...a], { cwd: dir, encoding: "utf8" });
  return { dir, put, get, run };
}
const adr = (id, status, resumo, dominio = "product") => `# ${id} — T${id}\n\n- Status: ${status}\n- Domínio: ${dominio}\n\n## Decisão (emenda)\nd\n\n## Resumo\n${resumo}\n`;

test("views: PRD, resumo obrigatório, superadas fora, propostas em aberto", () => {
  const p = projeto();
  p.put("docs/adr/0001-a.md", adr("0001", "accepted", "Vale A, ver [b](0002-b.md)"));
  p.put("docs/adr/0002-b.md", adr("0002", "superseded", "Valia B"));
  p.put("docs/adr/0003-c.md", adr("0003", "proposed", "", "design"));
  assert.equal(p.run("--check").status, 1);
  assert.equal(p.run().status, 0);
  const prd = p.get("docs/PRD.md");
  assert.match(prd, /Vale A, ver \[b\]\(adr\/0002-b\.md\)/);
  assert.doesNotMatch(prd, /Valia B/);
  assert.match(prd, /## Em aberto[\s\S]*ADR-0003/);
  assert.equal(p.run("--check").status, 0);
  p.put("docs/adr/0001-a.md", adr("0001", "accepted", ""));
  assert.match(p.run("--check").stderr, /sem a seção "## Resumo"/);
  p.put("docs/adr/0001-a.md", adr("0001", "accepted", "x".repeat(801)));
  assert.match(p.run("--check").stderr, /máximo 800/);
  p.put("docs/adr/0001-a.md", adr("0001", "accepted", "ok", "protocol"));
  assert.match(p.run("--check").stderr, /Domínio ausente ou inválido/);
  p.put("docs/adr/0001-a.md", adr("0001", "accepted", "ok"));
  p.put("docs/adr/0001-a.md", "\uFEFF" + adr("0001", "accepted", "ver [c](#contexto)"));
  assert.equal(p.run().status, 0);
  assert.match(p.get("docs/PRD.md"), /\(adr\/0001-a\.md#contexto\)/);
  p.put("docs/adr/2-curta.md", "x");
  assert.match(p.run().stderr, /fora do padrão/);
  fs.rmSync(path.join(p.dir, "docs/adr/2-curta.md"));
  p.put("docs/adr/0001-z.md", adr("0001", "accepted", "ok"));
  assert.match(p.run().stderr, /ADR 0001 duplicada/);
});

test("views: item encerrado é arquivado com links ajustados; estado inválido e ID repetido reprovam", () => {
  const p = projeto();
  p.put("docs/CHANGELOG.md", "x");
  const item = (estado) => `# R-001 — Um\n\n- Estado: ${estado}\n- Versão: v0.1.0\n- Assunto: a\n\n## Objetivo\n[cl](../CHANGELOG.md)\n\n## Escopo\ne\n\n## Validação\nv\n`;
  p.put("docs/roadmap/R-001-um.md", item("planejado"));
  assert.equal(p.run().status, 0);
  assert.match(p.get("docs/ROADMAP.md"), /## v0\.1\.0[\s\S]*R-001/);
  p.put("docs/roadmap/R-001-um.md", item("concluído"));
  assert.match(p.run("--check").stderr, /ainda no ROADMAP/);
  assert.equal(p.run().status, 0);
  assert.equal(fs.existsSync(path.join(p.dir, "docs/roadmap/R-001-um.md")), false);
  const h = p.get("docs/history/roadmap/R-001-um.md");
  assert.match(h, /- Data: \d{4}-\d\d-\d\d/);
  assert.match(h, /\(\.\.\/\.\.\/CHANGELOG\.md\)/);
  assert.match(p.get("docs/history/roadmap/INDEX.md"), /R-001 \| Um \| concluído/);
  assert.equal(p.run("--check").status, 0);
  p.put("docs/roadmap/R-001-outro.md", item("planejado"));
  assert.match(p.run().stderr, /R-001 duplicado/);
  fs.rmSync(path.join(p.dir, "docs/roadmap/R-001-outro.md"));
  p.put("docs/roadmap/R-002-x.md", item("mesclado na main"));
  assert.match(p.run().stderr, /Estado "mesclado na main" inválido/);
});

test("new: dois clones reservam números diferentes, inclusive a partir de uma branch", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "new-t-"));
  const sh = (cwd, c, ...a) => execFileSync(c, a, { cwd, encoding: "utf8", env });
  const bare = path.join(base, "r.git"), a = path.join(base, "a"), b = path.join(base, "b");
  sh(base, "git", "init", "-q", "--bare", "-b", "main", bare);
  sh(base, "git", "clone", "-q", bare, a);
  sh(a, "git", "checkout", "-qb", "main");
  fs.writeFileSync(path.join(a, "x"), "x"); sh(a, "git", "add", "-A"); sh(a, "git", "commit", "-qm", "chore: base"); sh(a, "git", "push", "-q", "origin", "main");
  sh(base, "git", "clone", "-q", bare, b);
  sh(b, "git", "checkout", "-qb", "feat/y");
  sh(a, process.execPath, script("new.mjs"), "item", "Primeiro");
  const out = sh(b, process.execPath, script("new.mjs"), "item", "Segundo");
  assert.match(out, /R-002 reservado/);
  sh(a, process.execPath, script("new.mjs"), "adr", "Objetivo");
  sh(b, "git", "fetch", "-q");
  const arvore = sh(b, "git", "ls-tree", "-r", "--name-only", "origin/main");
  assert.match(arvore, /docs\/roadmap\/R-001-primeiro\.md/);
  assert.match(arvore, /docs\/roadmap\/R-002-segundo\.md/);
  assert.match(arvore, /docs\/adr\/0001-objetivo\.md/);
  // o modelo do item segue o AGENTS.md: sem a seção Percurso, que saiu das regras (ADR 0023)
  assert.doesNotMatch(sh(b, "git", "show", "origin/main:docs/roadmap/R-002-segundo.md"), /## Percurso/);
  fs.rmSync(base, { recursive: true, force: true });
});

test("new: reserva ignora a árvore local em andamento e não deixa worktree para trás", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "new-h-"));
  const sh = (cwd, c, ...a) => execFileSync(c, a, { cwd, encoding: "utf8", env });
  const bare = path.join(base, "r.git"), a = path.join(base, "a");
  sh(base, "git", "init", "-q", "--bare", "-b", "main", bare);
  sh(base, "git", "init", "-q", "-b", "main", a);
  sh(a, "git", "remote", "add", "origin", bare);
  const vazio = spawnSync(process.execPath, [script("new.mjs"), "item", "Cedo"], { cwd: a, encoding: "utf8", env });
  assert.match(vazio.stderr, /sem|ainda não tem|couldn't|✘ new/);
  fs.mkdirSync(path.join(a, ".githooks"));
  fs.copyFileSync(fileURLToPath(new URL("../.githooks/pre-push", import.meta.url)), path.join(a, ".githooks/pre-push"));
  fs.chmodSync(path.join(a, ".githooks/pre-push"), 0o755);
  sh(a, "git", "add", "-A"); sh(a, "git", "commit", "-qm", "chore: base"); sh(a, "git", "push", "-q", "origin", "main");
  sh(a, "git", "config", "core.hooksPath", ".githooks"); // sem scripts/check.mjs: um push comum falharia
  sh(a, "git", "checkout", "-qb", "feat/wip");
  assert.match(sh(a, process.execPath, script("new.mjs"), "item", "Durante WIP"), /R-001 reservado/);
  fs.mkdirSync(path.join(a, "docs/roadmap"), { recursive: true });
  sh(a, "git", "checkout", "-q", "main"); sh(a, "git", "pull", "-q", "origin", "main");
  fs.writeFileSync(path.join(a, "docs/roadmap/R-009-ruim.md"), "# R-009 — r\n\n- Estado: xxx\n");
  sh(a, "git", "add", "-A"); sh(a, "git", "commit", "-qm", "docs: ruim"); execFileSync("git", ["push", "-q", "origin", "main"], { cwd: a, env: { ...env, RESERVA_DOCS: "1" } });
  assert.equal(spawnSync(process.execPath, [script("new.mjs"), "item", "Z"], { cwd: a, env }).status, 1);
  assert.equal(sh(a, "git", "worktree", "list").trim().split("\n").length, 1);
  fs.rmSync(base, { recursive: true, force: true });
});

test("new: seis clones ao mesmo tempo recebem números distintos", async () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "new-p-"));
  const sh = (cwd, c, ...a) => execFileSync(c, a, { cwd, encoding: "utf8", env, stdio: ["ignore", "pipe", "pipe"] });
  const bare = path.join(base, "r.git"), seed = path.join(base, "s");
  sh(base, "git", "init", "-q", "--bare", "-b", "main", bare);
  sh(base, "git", "init", "-q", "-b", "main", seed);
  fs.writeFileSync(path.join(seed, "x"), "x"); sh(seed, "git", "add", "-A"); sh(seed, "git", "commit", "-qm", "chore: base"); sh(seed, "git", "push", "-q", bare, "main");
  const clones = [1, 2, 3, 4, 5, 6].map((i) => { const d = path.join(base, "c" + i); sh(base, "git", "clone", "-q", bare, d); return d; });
  const codigos = await Promise.all(clones.map((d, i) => new Promise((ok) => spawn(process.execPath, [script("new.mjs"), "item", "P" + i], { cwd: d, env, stdio: "ignore" }).on("exit", ok))));
  assert.deepEqual(codigos, [0, 0, 0, 0, 0, 0]);
  sh(seed, "git", "fetch", "-q", bare, "main");
  const ids = sh(seed, "git", "ls-tree", "-r", "--name-only", "FETCH_HEAD", "docs/roadmap").match(/R-\d+/g);
  assert.equal(new Set(ids).size, 6);
  fs.rmSync(base, { recursive: true, force: true });
});

test("pre-commit: arquiva no mesmo commit e recusa commit parcial", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "hook-"));
  const sh = (c, ...a) => execFileSync(c, a, { cwd: dir, encoding: "utf8", env, stdio: ["ignore", "pipe", "pipe"] });
  fs.mkdirSync(path.join(dir, "scripts")); fs.mkdirSync(path.join(dir, ".githooks")); fs.mkdirSync(path.join(dir, "docs/roadmap"), { recursive: true });
  for (const f of ["views.mjs", "lib.mjs"]) fs.copyFileSync(script(f), path.join(dir, "scripts", f));
  fs.copyFileSync(fileURLToPath(new URL("../.githooks/pre-commit", import.meta.url)), path.join(dir, ".githooks/pre-commit"));
  fs.chmodSync(path.join(dir, ".githooks/pre-commit"), 0o755);
  const item = path.join(dir, "docs/roadmap/R-001-um.md");
  const texto = (e) => `# R-001 — Um\n\n- Estado: ${e}\n\n## Objetivo\no\n\n## Escopo\ne\n\n## Validação\nv\n`;
  sh("git", "init", "-q", "-b", "main"); sh("git", "config", "core.hooksPath", ".githooks");
  fs.writeFileSync(item, texto("planejado")); sh("git", "add", "-A"); sh("git", "commit", "-qm", "docs: a");
  fs.writeFileSync(item, texto("concluído"));
  assert.throws(() => sh("git", "commit", "-qm", "docs: parcial", "--", "docs/roadmap/R-001-um.md"), /commit parcial/);
  sh("git", "add", "-A"); sh("git", "commit", "-qm", "docs: encerra");
  assert.equal(sh("git", "status", "--porcelain"), "");
  assert.match(sh("git", "ls-files"), /docs\/history\/roadmap\/R-001-um\.md/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("views: o aviso dos gerados cita o caminho real do script", () => {
  const p = projeto();
  for (const n of ["views.mjs", "lib.mjs"]) p.put(`ferramentas/${n}`, fs.readFileSync(script(n), "utf8"));
  p.put("docs/adr/0001-a.md", adr("0001", "accepted", "ok"));
  const r = spawnSync(process.execPath, [path.join(fs.realpathSync(p.dir), "ferramentas/views.mjs")], { cwd: fs.realpathSync(p.dir), encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  assert.match(p.get("docs/PRD.md"), /rode `node ferramentas\/views\.mjs`/);
});

test("pre-push: num worktree ligado, o check não herda GIT_DIR (senão os testes escrevem no repositório real)", () => {
  // o hook do seed roda scripts/check.mjs; o da raiz do EasyDocs roda npm run check
  // o hook da raiz só existe no EasyDocs (scripts em seed/); num projeto gerado, ../../ sairia do projeto
  const noEasyDocs = path.basename(fileURLToPath(new URL("..", import.meta.url))) === "seed";
  const hooks = ["../.githooks/pre-push", ...(noEasyDocs ? ["../../.githooks/pre-push"] : [])].map((h) => fileURLToPath(new URL(h, import.meta.url))).filter((h) => fs.existsSync(h));
  assert.ok(hooks.length >= 1);
  const limpo = Object.fromEntries(Object.entries(env).filter(([k]) => !["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE", "RESERVA_DOCS"].includes(k)));
  for (const hook of hooks) {
    const base = fs.mkdtempSync(path.join(os.tmpdir(), "wt-"));
    const bare = path.join(base, "r.git"), a = path.join(base, "a"), w = path.join(base, "w"), saida = path.join(base, "env.txt");
    const sh = (cwd, c, ...x) => execFileSync(c, x, { cwd, encoding: "utf8", env: limpo, stdio: ["ignore", "pipe", "pipe"] });
    sh(base, "git", "init", "-q", "--bare", "-b", "main", bare);
    sh(base, "git", "init", "-q", "-b", "main", a);
    fs.mkdirSync(path.join(a, "scripts")); fs.mkdirSync(path.join(a, ".githooks"));
    fs.writeFileSync(path.join(a, "scripts/check.mjs"), `import fs from "node:fs"; fs.writeFileSync(${JSON.stringify(saida)}, String(process.env.GIT_DIR ?? "limpo") + (String(process.env.GIT_CONFIG_PARAMETERS ?? "").includes("a.b") ? "+config" : ""));\n`);
    fs.writeFileSync(path.join(a, "package.json"), '{"scripts":{"check":"node scripts/check.mjs"}}\n');
    fs.copyFileSync(hook, path.join(a, ".githooks/pre-push")); fs.chmodSync(path.join(a, ".githooks/pre-push"), 0o755);
    sh(a, "git", "add", "-A"); sh(a, "git", "update-index", "--chmod=+x", ".githooks/pre-push"); sh(a, "git", "commit", "-qm", "chore: base");
    sh(a, "git", "remote", "add", "origin", bare);
    sh(a, "git", "config", "core.hooksPath", ".githooks");
    sh(a, "git", "worktree", "add", "-q", w, "-b", "docs/z");
    sh(w, "git", "-c", "a.b=c", "push", "-q", "origin", "docs/z");
    assert.equal(fs.readFileSync(saida, "utf8"), "limpo+config", hook); // some GIT_DIR, fica a configuração de git -c
    fs.rmSync(base, { recursive: true, force: true });
  }
});

test("new: sem hooks ativos e com os scripts fora de scripts/, a reserva não deixa a main desatualizada", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "new-s-"));
  const sh = (cwd, c, ...a) => execFileSync(c, a, { cwd, encoding: "utf8", env, stdio: ["ignore", "pipe", "pipe"] });
  const bare = path.join(base, "r.git"), a = path.join(base, "a");
  sh(base, "git", "init", "-q", "--bare", "-b", "main", bare);
  sh(base, "git", "init", "-q", "-b", "main", a);
  sh(a, "git", "remote", "add", "origin", bare);
  fs.mkdirSync(path.join(a, "ferramentas"));
  for (const n of ["new.mjs", "views.mjs", "lib.mjs"]) fs.copyFileSync(script(n), path.join(a, "ferramentas", n));
  sh(a, "git", "add", "-A"); sh(a, "git", "commit", "-qm", "chore: base"); sh(a, "git", "push", "-q", "origin", "main");
  sh(a, process.execPath, "ferramentas/new.mjs", "item", "Um");
  assert.match(fs.readFileSync(path.join(a, "docs/ROADMAP.md"), "utf8"), /node ferramentas\/views\.mjs/);
  const r = spawnSync(process.execPath, ["ferramentas/views.mjs", "--check"], { cwd: a, encoding: "utf8", env });
  assert.equal(r.status, 0, r.stderr);
  fs.rmSync(base, { recursive: true, force: true });
});

test("fora de hook: testes, check e new não obedecem a um GIT_DIR herdado (alias do git, rebase -x)", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "sent-"));
  const limpo = { ...env }; for (const k of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE", "NODE_TEST_CONTEXT"]) delete limpo[k];
  const sh = (cwd, c, ...a) => execFileSync(c, a, { cwd, encoding: "utf8", env: limpo });
  const alvo = path.join(base, "sentinela");
  sh(base, "git", "init", "-q", "-b", "main", alvo);
  fs.writeFileSync(path.join(alvo, "f"), "f"); sh(alvo, "git", "add", "-A"); sh(alvo, "git", "commit", "-qm", "chore: sentinela");
  const foto = () => sh(alvo, "git", "rev-parse", "HEAD") + sh(alvo, "git", "config", "--list", "--local") + sh(alvo, "git", "status", "--porcelain") + sh(alvo, "git", "for-each-ref");
  const antes = foto();
  const sujo = { ...limpo, GIT_DIR: path.join(alvo, ".git") };
  const r = spawnSync(process.execPath, ["--test", script("release.test.mjs")], { cwd: base, env: sujo, encoding: "utf8" });
  assert.equal(foto(), antes, "o repositório sentinela foi alterado");
  assert.equal(r.status, 0, r.stdout);
  // check.mjs repassa ambiente limpo aos testes do projeto (qualquer linguagem)
  const proj = path.join(base, "p");
  fs.mkdirSync(path.join(proj, "scripts"), { recursive: true });
  fs.writeFileSync(path.join(proj, "scripts/test.mjs"), 'process.exit(process.env.GIT_DIR ? 1 : 0);\n');
  const c = spawnSync(process.execPath, [script("check.mjs")], { cwd: proj, env: sujo, encoding: "utf8" });
  assert.equal(c.status, 0, c.stderr);
  // new.mjs cria no projeto onde foi chamado, não no repositório do GIT_DIR
  const meu = path.join(base, "meu");
  sh(base, "git", "init", "-q", "-b", "main", meu);
  const n = spawnSync(process.execPath, [script("new.mjs"), "item", "Aqui"], { cwd: meu, env: sujo, encoding: "utf8" });
  assert.equal(n.status, 0, n.stderr);
  assert.equal(foto(), antes);
  fs.rmSync(base, { recursive: true, force: true });
});

test("new: repete a reserva quando o remoto falha ao migrar objetos; de subpasta usa a raiz do repositório", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "new-m-"));
  const sh = (cwd, c, ...a) => execFileSync(c, a, { cwd, encoding: "utf8", env, stdio: ["ignore", "pipe", "pipe"] });
  const bare = path.join(base, "r.git"), a = path.join(base, "a");
  sh(base, "git", "init", "-q", "--bare", "-b", "main", bare);
  sh(base, "git", "init", "-q", "-b", "main", a);
  sh(a, "git", "remote", "add", "origin", bare);
  fs.mkdirSync(path.join(a, "ferramentas"));
  for (const n of ["new.mjs", "views.mjs", "lib.mjs"]) fs.copyFileSync(script(n), path.join(a, "ferramentas", n));
  sh(a, "git", "add", "-A"); sh(a, "git", "commit", "-qm", "chore: base"); sh(a, "git", "push", "-q", "origin", "main");
  fs.writeFileSync(path.join(bare, "hooks/pre-receive"), '#!/bin/sh\n[ -f ja ] && exit 0\n: > ja\necho "unable to migrate objects to permanent storage" >&2\nexit 1\n', { mode: 0o755 });
  fs.mkdirSync(path.join(a, "docs"), { recursive: true });
  const r = spawnSync(process.execPath, ["../ferramentas/new.mjs", "item", "Um"], { cwd: path.join(a, "docs"), encoding: "utf8", env });
  assert.equal(r.status, 0, r.stderr);
  assert.match(fs.readFileSync(path.join(a, "docs/ROADMAP.md"), "utf8"), /node ferramentas\/views\.mjs/);
  assert.equal(fs.existsSync(path.join(a, "docs/docs")), false);
  fs.rmSync(base, { recursive: true, force: true });
});

test("views: rodar por um atalho de pasta (junção/symlink) não acusa gerado desatualizado", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "jun-"));
  const real = path.join(base, "real"), atalho = path.join(base, "atalho");
  fs.mkdirSync(path.join(real, "seed/scripts"), { recursive: true });
  for (const n of ["views.mjs", "lib.mjs"]) fs.copyFileSync(script(n), path.join(real, "seed/scripts", n));
  assert.equal(spawnSync(process.execPath, ["seed/scripts/views.mjs"], { cwd: real, env }).status, 0);
  fs.symlinkSync(real, atalho, "junction");
  const r = spawnSync(process.execPath, [path.join(atalho, "seed/scripts/views.mjs"), "--check"], { cwd: atalho, env, encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  fs.rmSync(atalho, { force: true, recursive: false });
  fs.rmSync(base, { recursive: true, force: true });
});

test("views: prioridade ordena o ROADMAP dentro da versão; valor inválido reprova", () => {
  const p = projeto();
  const item = (id, pri) => `# ${id} — T${id}\n\n- Estado: planejado\n- Versão: v0.2.0\n- Prioridade:${pri}\n- Assunto: a\n\n## Objetivo\no\n\n## Escopo\ne\n\n## Validação\nv\n`;
  p.put("docs/roadmap/R-001-a.md", item("R-001", ""));
  p.put("docs/roadmap/R-002-b.md", item("R-002", " 10"));
  p.put("docs/roadmap/R-003-c.md", item("R-003", " 2"));
  assert.equal(p.run().status, 0);
  const r = p.get("docs/ROADMAP.md");
  assert.deepEqual(r.match(/^\| R-\d+/gm), ["| R-003", "| R-002", "| R-001"]);
  assert.match(r, /\| R-003 \| 2 \|/);
  for (const ruim of [" alta", " 0", " 1.5"]) {
    p.put("docs/roadmap/R-001-a.md", item("R-001", ruim));
    assert.match(p.run().stderr, /Prioridade ".*" inválida/, ruim);
  }
});

test("views: ADR rejected é válida, aparece no índice e fica fora do PRD", () => {
  const p = projeto();
  p.put("docs/adr/0001-a.md", adr("0001", "rejected", "Nao vale"));
  assert.equal(p.run().status, 0);
  assert.match(p.get("docs/adr/INDEX.md"), /rejected/);
  assert.doesNotMatch(p.get("docs/PRD.md"), /Nao vale|ADR-0001/);
});

test("new: esqueletos trazem Prioridade no item e Revisões na ADR", () => {
  const p = projeto();
  const n = (...a) => spawnSync(process.execPath, [script("new.mjs"), ...a], { cwd: p.dir, encoding: "utf8", env });
  assert.equal(n("item", "Um").status, 0);
  assert.equal(n("adr", "Dois").status, 0);
  assert.match(p.get("docs/roadmap/R-001-um.md"), /^- Prioridade:$/m);
  assert.match(p.get("docs/adr/0001-dois.md"), /## Revisões[\s\S]*## Resumo/);
});

test("git herdado: some o que aponta para um repositório; a configuração passada por git -c fica", () => {
  const e = { GIT_DIR: "x", GIT_WORK_TREE: "y", GIT_INDEX_FILE: "z", GIT_CONFIG_COUNT: "1", GIT_CONFIG_PARAMETERS: "'a.b=c'", GIT_CONFIG_KEY_0: "a.b" };
  semGitHerdado(e);
  assert.deepEqual(Object.keys(e).sort(), ["GIT_CONFIG_COUNT", "GIT_CONFIG_KEY_0", "GIT_CONFIG_PARAMETERS"]);
});

test("new: com GIT_DIR herdado de outro repositório, reserva no remoto deste projeto", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "sent-r-"));
  const sh = (cwd, c, ...a) => execFileSync(c, a, { cwd, encoding: "utf8", env, stdio: ["ignore", "pipe", "pipe"] });
  const monta = (nome) => {
    const bare = path.join(base, nome + ".git"), dir = path.join(base, nome);
    sh(base, "git", "init", "-q", "--bare", "-b", "main", bare);
    sh(base, "git", "init", "-q", "-b", "main", dir);
    fs.writeFileSync(path.join(dir, "f"), nome); sh(dir, "git", "add", "-A"); sh(dir, "git", "commit", "-qm", "chore: base");
    sh(dir, "git", "remote", "add", "origin", bare); sh(dir, "git", "push", "-q", "origin", "main");
    return { bare, dir };
  };
  const alvo = monta("sentinela"), meu = monta("meu");
  const antes = sh(alvo.bare, "git", "rev-parse", "main");
  const r = spawnSync(process.execPath, [script("new.mjs"), "item", "Aqui"], { cwd: meu.dir, encoding: "utf8", env: { ...env, GIT_DIR: path.join(alvo.dir, ".git") } });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(sh(alvo.bare, "git", "rev-parse", "main"), antes);
  assert.match(sh(meu.bare, "git", "ls-tree", "-r", "--name-only", "main"), /R-001-aqui\.md/);
  fs.rmSync(base, { recursive: true, force: true });
});

test("views: item encerrado com erro não é arquivado (senão a segunda execução passaria)", () => {
  const p = projeto();
  p.put("docs/roadmap/R-001-a.md", "# R-001 — T\n\n- Estado: concluído\n- Versão:\n- Prioridade: alta\n- Assunto: a\n\n## Objetivo\no\n\n## Escopo\ne\n\n## Validação\nv\n");
  assert.equal(p.run().status, 1);
  assert.equal(fs.existsSync(path.join(p.dir, "docs/roadmap/R-001-a.md")), true);
  assert.equal(p.run().status, 1);
});
