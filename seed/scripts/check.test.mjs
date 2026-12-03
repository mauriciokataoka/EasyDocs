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
  assert.equal(run("check.mjs"), 1); // código sem scripts/test.mjs
  put("scripts/test.mjs", "process.exit(0);\n");
  assert.equal(run("check.mjs"), 0);
  put("scripts/test.mjs", "process.exit(1);\n");
  assert.equal(run("check.mjs"), 1);
  fs.rmSync(dir, { recursive: true, force: true });
});
