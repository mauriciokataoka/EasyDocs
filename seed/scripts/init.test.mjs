// @ADR-0022
// A semente é usada copiando a pasta: copia seed/ para um lugar descartável, roda o init e confere o resultado.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { semGitHerdado } from "./lib.mjs";

semGitHerdado();
// os testes montam o próprio git: configuração de `git -c` de quem os chamou não entra
delete process.env.GIT_CONFIG_PARAMETERS;
delete process.env.GIT_CONFIG_COUNT;
const env = { ...process.env, GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t" };
const semente = fileURLToPath(new URL("..", import.meta.url));
const git = (cwd, ...a) => execFileSync("git", a, { cwd, encoding: "utf8", env, stdio: ["ignore", "pipe", "pipe"] }).trim();
const roda = (dir, script, ...a) => spawnSync(process.execPath, [path.join(dir, "scripts", script), ...a], { cwd: dir, encoding: "utf8", env });
function copia(t, nome = "meu-projeto") {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "init-"));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const dir = path.join(base, nome);
  fs.cpSync(semente, dir, { recursive: true });
  return { base, dir };
}

test("semente copiada: os documentos já vêm gerados e em dia", (t) => {
  const { dir } = copia(t);
  const r = roda(dir, "views.mjs", "--check");
  assert.equal(r.status, 0, r.stderr);
  assert.equal(fs.existsSync(path.join(dir, "SCAFFOLD.md")), false);
});

test("init: repositório, hooks, nome, CLAUDE.md, primeiro commit; check passa; rodar de novo não muda nada", (t) => {
  const { dir } = copia(t);
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(git(dir, "branch", "--show-current"), "main");
  assert.equal(git(dir, "config", "core.hooksPath"), ".githooks");
  assert.equal(git(dir, "log", "--format=%s"), "docs: inicia o projeto");
  assert.equal(git(dir, "status", "--porcelain"), "");
  for (const l of git(dir, "ls-files", "-s", ".githooks").split("\n")) assert.match(l, /^100755 /);
  assert.match(fs.readFileSync(path.join(dir, "README.md"), "utf8"), /^# meu-projeto$/m);
  assert.equal(fs.readFileSync(path.join(dir, "CLAUDE.md"), "utf8"), "@AGENTS.md\n");
  const check = roda(dir, "check.mjs");
  assert.equal(check.status, 0, check.stderr);
  assert.doesNotMatch(check.stderr, /aviso/);
  const head = git(dir, "rev-parse", "HEAD");
  const de = roda(dir, "init.mjs");
  assert.equal(de.status, 0, de.stderr);
  assert.equal(git(dir, "rev-parse", "HEAD"), head);
  assert.equal(git(dir, "status", "--porcelain"), "");
});

test("init: o projeto iniciado reserva o próximo número depois dos que a semente traz", (t) => {
  const { dir } = copia(t);
  assert.equal(roda(dir, "init.mjs").status, 0);
  const r = roda(dir, "new.mjs", "item", "Outro");
  assert.equal(r.status, 0, r.stderr);
  assert.equal(fs.existsSync(path.join(dir, "docs/roadmap/R-005-outro.md")), true);
});

test("init: conteúdo que não veio da semente faz parar sem alterar nada", (t) => {
  const { dir } = copia(t);
  fs.writeFileSync(path.join(dir, "segredo.txt"), "x");
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /não veio da semente: segredo\.txt/);
  assert.equal(fs.existsSync(path.join(dir, ".git")), false);
  assert.equal(fs.existsSync(path.join(dir, "CLAUDE.md")), false);
});

test("init: dentro de outro repositório recusa e não toca nele", (t) => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "init-"));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  git(base, "init", "-q", "-b", "main");
  const dir = path.join(base, "seed");
  fs.cpSync(semente, dir, { recursive: true });
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /dentro de outro repositório/);
  assert.equal(spawnSync("git", ["config", "--local", "core.hooksPath"], { cwd: base, env }).status, 1);
  assert.equal(fs.existsSync(path.join(dir, ".git")), false);
});

test("init: GIT_DIR herdado de outro repositório não o desvia", (t) => {
  const { base, dir } = copia(t);
  const alvo = path.join(base, "alvo");
  git(base, "init", "-q", "-b", "main", alvo);
  const r = spawnSync(process.execPath, [path.join(dir, "scripts/init.mjs")], { cwd: dir, encoding: "utf8", env: { ...env, GIT_DIR: path.join(alvo, ".git") } });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(spawnSync("git", ["rev-parse", "-q", "--verify", "HEAD"], { cwd: alvo, env }).status, 1);
  assert.equal(git(dir, "log", "--format=%s"), "docs: inicia o projeto");
});
