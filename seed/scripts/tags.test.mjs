// @ADR-0012
// Regressão do tags.mjs: entidade pública sem tag reprova; tag acima ou no cabeçalho aprova; referência inexistente reprova.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

test("tags: sem tag falha; com tag (acima/cabeçalho) passa; ID inexistente falha", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tags-"));
  fs.mkdirSync(path.join(dir, "src"), { recursive: true });
  fs.mkdirSync(path.join(dir, "docs/adr"), { recursive: true });
  fs.writeFileSync(path.join(dir, "docs/adr/0001-x.md"), "# ADR\n");
  fs.mkdirSync(path.join(dir, "docs/roadmap"));
  fs.writeFileSync(path.join(dir, "docs/roadmap/R-004-x.md"), "# R-004 — x\n");
  const put = (name, text) => fs.writeFileSync(path.join(dir, "src", name), text);
  const run = () => spawnSync("node", [fileURLToPath(new URL("tags.mjs", import.meta.url))], { cwd: dir, encoding: "utf8" }).status;
  put("a.ts", "export function f() {}\n");
  assert.equal(run(), 1); // sem tag
  put("a.ts", "// @ROADMAP R-004\nexport function f() {}\n");
  assert.equal(run(), 0); // tag acima / cabeçalho
  put("a.ts", "// @ADR-0099\nexport function f() {}\n");
  assert.equal(run(), 1); // ADR inexistente
  put("a.ts", "// @ROADMAP R-00\nexport function f() {}\n");
  assert.equal(run(), 1); // R-00 não pode casar por substring com R-004
  put("a.ts", "const x = 1;\n"); // sem entidade pública
  put("b.py", "def g():\n    pass\n");
  assert.equal(run(), 1); // python sem tag
  put("b.py", "# @ADR-0001\ndef g():\n    pass\n");
  assert.equal(run(), 0);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("tags: só vale a tag completa e dentro de comentário", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tags-"));
  fs.mkdirSync(path.join(dir, "src"), { recursive: true });
  fs.mkdirSync(path.join(dir, "docs/roadmap"), { recursive: true });
  fs.writeFileSync(path.join(dir, "docs/roadmap/R-004-x.md"), "# R-004 — x\n");
  const run = (nome, linhas) => {
    const f = path.join(dir, "src", nome);
    fs.writeFileSync(f, linhas.join("\n") + "\n");
    const r = spawnSync(process.execPath, [fileURLToPath(new URL("tags.mjs", import.meta.url))], { cwd: dir, encoding: "utf8" });
    fs.rmSync(f);
    return r.status;
  };
  const fn = "export function f() {}";
  const reprova = {
    "ROADMAP sem identificador": ["a.js", ["// @ROADMAP", fn]],
    "tag dentro de string no cabeçalho": ["a.js", ["const s = '@PRD';", fn]],
    "tag em string depois de // dentro de aspas": ["a.js", ['const u = "http://x @PRD";', fn]],
    "tag em texto de template de várias linhas": ["a.js", ["const t = `", "@PRD", "`;", fn]],
    "tag em string python": ["b.py", ['s = "# @PRD"', "def g():", "    pass"]],
    "tag em string python de várias linhas": ["b.py", ['s = """', "@PRD", '"""', "def g():", "    pass"]],
  };
  for (const [caso, [nome, linhas]] of Object.entries(reprova)) assert.equal(run(nome, linhas), 1, caso);
  const aprova = {
    "linha de comentário": ["a.js", ["// @ROADMAP R-004", fn]],
    "comentário no fim da linha": ["a.js", ["const x = 1; // @PRD", fn]],
    "bloco sem asteriscos": ["a.js", ["/*", "  @PRD", "*/", fn]],
    "bloco com asteriscos": ["a.js", ["/**", " * @PRD", " */", fn]],
    "depois de uma regex com aspas": ["a.js", ["const r = /['\"`]/g;", "// @PRD", fn]],
    "comentário python": ["b.py", ["# @PRD", "def g():", "    pass"]],
    "docstring do módulo": ["b.py", ['"""', "Módulo.", "@PRD", '"""', "def g():", "    pass"]],
    "docstring da função": ["b.py", ["x = 1"].concat(Array(20).fill("x = 1"), ["def g():", '    """@PRD"""', "    pass"])],
  };
  for (const [caso, [nome, linhas]] of Object.entries(aprova)) assert.equal(run(nome, linhas), 0, caso);
  fs.rmSync(dir, { recursive: true, force: true });
});
