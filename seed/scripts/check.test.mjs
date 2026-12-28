// @ADR-0019
// Regressão do check.mjs: projeto mínimo passa; CRLF não conta como diferença; código sem testes reprova.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const script = (n) => fileURLToPath(new URL(n, import.meta.url));

test("check: gerados em dia (mesmo em CRLF) e testes obrigatórios quando há src/", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "chk-"));
  const put = (f, t) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); };
  const run = (s) => spawnSync(process.execPath, [script(s)], { cwd: dir, encoding: "utf8" }).status;
  put("docs/adr/0001-x.md", "# 0001 — X\n\n- Status: accepted\n- Domínio: product\n\n## Resumo\nr\n");
  assert.equal(run("check.mjs"), 1); // gerados ausentes
  assert.equal(run("views.mjs"), 0);
  assert.equal(run("check.mjs"), 0);
  const prd = path.join(dir, "docs/PRD.md");
  fs.writeFileSync(prd, fs.readFileSync(prd, "utf8").replace(/\n/g, "\r\n"));
  assert.equal(run("check.mjs"), 0);
  put("src/a.txt", "x");
  put("docs/adr/0002-stack.md", "# 0002 — Stack\n\n- Status: accepted\n- Domínio: architecture\n\n## Resumo\nr\n");
  assert.equal(run("views.mjs"), 0);
  assert.equal(run("check.mjs"), 1); // código sem scripts/test.mjs
  put("scripts/test.mjs", "process.exit(0);\n");
  assert.equal(run("check.mjs"), 0);
  put("scripts/test.mjs", "process.exit(1);\n");
  assert.equal(run("check.mjs"), 1);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("check: âncora de título com código inline conserva o texto do código", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "chk-"));
  const put = (f, t) => fs.writeFileSync(path.join(dir, f), t);
  const run = () => spawnSync(process.execPath, [script("check.mjs")], { cwd: dir, encoding: "utf8" });
  put("a.md", [
    "# Teste", "## Uso de `Node`", "## Campo `user_name` e _ênfase_", "## [`init`](a.md) e `<div>`",
    "```", "## dentro de bloco", "```",
    "[1](#uso-de-node) [2](#campo-user_name-e-ênfase) [3](#init-e-div)", "",
  ].join("\n\n"));
  const ok = run();
  assert.equal(ok.status, 0, ok.stderr);
  put("b.md", "[x](a.md#uso-de) [y](a.md#dentro-de-bloco)\n");
  const ruim = run();
  assert.equal(ruim.status, 1);
  assert.match(ruim.stderr, /uso-de\b/);
  assert.match(ruim.stderr, /dentro-de-bloco/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("check: âncoras com sublinhado nas pontas, link em código e emoji no começo", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "chk-"));
  fs.writeFileSync(path.join(dir, "a.md"), [
    "# Teste", "## _private", "## Campo _id", "## snake_case_", "## Use `[a](b)`", "## 🚀 Início", "## __forte__ aqui",
    "[1](#_private) [2](#campo-_id) [3](#snake_case_) [4](#use-ab) [5](#-início) [6](#forte-aqui)", "",
  ].join("\n\n"));
  const r = spawnSync(process.execPath, [script("check.mjs")], { cwd: dir, encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("check: código em src/ exige ADR de arquitetura aceita (ADR 0023)", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "chk-"));
  const put = (f, t) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); };
  const run = (s) => spawnSync(process.execPath, [script(s)], { cwd: dir, encoding: "utf8" });
  const adr = (status) => put("docs/adr/0002-stack.md", `# 0002 — Stack\n\n- Status: ${status}\n- Domínio: architecture\n\n## Resumo\nr\n`);
  put("docs/adr/0001-x.md", "# 0001 — X\n\n- Status: accepted\n- Domínio: product\n\n## Resumo\nr\n");
  put("scripts/test.mjs", "process.exit(0);\n");
  assert.equal(run("views.mjs").status, 0);
  assert.equal(run("check.mjs").status, 0); // sem código: não exige
  put("src/a.txt", "x");
  const sem = run("check.mjs");
  assert.equal(sem.status, 1);
  assert.match(sem.stderr, /ADR de arquitetura/);
  adr("proposed");
  assert.equal(run("views.mjs").status, 0);
  assert.equal(run("check.mjs").status, 1); // proposta ainda não vale
  adr("accepted");
  assert.equal(run("views.mjs").status, 0);
  assert.equal(run("check.mjs").status, 0);
  fs.rmSync(dir, { recursive: true, force: true });
});
