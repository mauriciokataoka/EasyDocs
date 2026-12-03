// @ADR-0019
// Regressão do views.mjs e do new.mjs: PRD só com resumos de ADRs aceitas; arquivamento automático; reserva de números.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const script = (n) => fileURLToPath(new URL(n, import.meta.url));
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
  p.put("docs/adr/0001-z.md", adr("0001", "accepted", "ok"));
  assert.match(p.run().stderr, /ADR 0001 duplicada/);
});

test("views: item encerrado é arquivado com links ajustados; estado inválido e ID repetido reprovam", () => {
  const p = projeto();
  p.put("docs/CHANGELOG.md", "x");
  const item = (estado) => `# R-001 — Um\n\n- Estado: ${estado}\n- Versão: v0.1.0\n- Assunto: a\n\n## Objetivo\n[cl](../CHANGELOG.md)\n`;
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
  fs.rmSync(base, { recursive: true, force: true });
});
