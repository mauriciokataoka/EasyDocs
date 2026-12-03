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
// num projeto já iniciado a pasta acima não é mais a semente: não há o que copiar
const opcao = { skip: fs.existsSync(path.join(semente, ".git")) && "só roda na semente ainda não iniciada" };
const git = (cwd, ...a) => execFileSync("git", a, { cwd, encoding: "utf8", env, stdio: ["ignore", "pipe", "pipe"] }).trim();
const roda = (dir, script, ...a) => spawnSync(process.execPath, [path.join(dir, "scripts", script), ...a], { cwd: dir, encoding: "utf8", env });
function copia(t, nome = "meu-projeto") {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "init-"));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const dir = path.join(base, nome);
  fs.cpSync(semente, dir, { recursive: true });
  return { base, dir };
}

test("semente copiada: os documentos já vêm gerados e em dia", opcao, (t) => {
  const { dir } = copia(t);
  const r = roda(dir, "views.mjs", "--check");
  assert.equal(r.status, 0, r.stderr);
  assert.equal(fs.existsSync(path.join(dir, "SCAFFOLD.md")), false);
});

test("init: repositório, hooks, nome, CLAUDE.md, primeiro commit; check passa; rodar de novo não muda nada", opcao, (t) => {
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

test("init: o projeto iniciado reserva o próximo número depois dos que a semente traz", opcao, (t) => {
  const { dir } = copia(t);
  assert.equal(roda(dir, "init.mjs").status, 0);
  const r = roda(dir, "new.mjs", "item", "Outro");
  assert.equal(r.status, 0, r.stderr);
  assert.equal(fs.existsSync(path.join(dir, "docs/roadmap/R-004-outro.md")), true);
});

test("init: conteúdo que não veio da semente faz parar sem alterar nada", opcao, (t) => {
  const { dir } = copia(t);
  fs.writeFileSync(path.join(dir, "segredo.txt"), "x");
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /não veio da semente: segredo\.txt/);
  assert.equal(fs.existsSync(path.join(dir, ".git")), false);
  assert.equal(fs.existsSync(path.join(dir, "CLAUDE.md")), false);
});

test("init: dentro de outro repositório recusa e não toca nele", opcao, (t) => {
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

test("init: GIT_DIR herdado de outro repositório não o desvia", opcao, (t) => {
  const { base, dir } = copia(t);
  const alvo = path.join(base, "alvo");
  git(base, "init", "-q", "-b", "main", alvo);
  const r = spawnSync(process.execPath, [path.join(dir, "scripts/init.mjs")], { cwd: dir, encoding: "utf8", env: { ...env, GIT_DIR: path.join(alvo, ".git") } });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(spawnSync("git", ["rev-parse", "-q", "--verify", "HEAD"], { cwd: alvo, env }).status, 1);
  assert.equal(git(dir, "log", "--format=%s"), "docs: inicia o projeto");
});

// cada preparo põe a cópia numa situação em que o init tem de parar antes de mexer em qualquer coisa
const paradas = [
  ["conteúdo extra dentro das pastas da semente", /não veio da semente: .*assets\/chave\.txt/, (d) => { for (const f of ["assets/chave.txt", "docs/senha.txt", ".vscode/extra.json"]) fs.writeFileSync(path.join(d, f), "x"); }],
  ["cópia sem um arquivo oculto", /cópia incompleta.*\.gitignore/, (d) => fs.rmSync(path.join(d, ".gitignore"))],
  ["cópia sem os hooks", /cópia incompleta.*pre-commit/, (d) => fs.rmSync(path.join(d, ".githooks"), { recursive: true })],
  ["CLAUDE.md com regras próprias", /CLAUDE\.md desta pasta tem conteúdo próprio/, (d) => fs.writeFileSync(path.join(d, "CLAUDE.md"), "regra minha\n")],
];
for (const [nome, motivo, preparar] of paradas) test(`init para sem alterar: ${nome}`, opcao, (t) => {
  const { dir } = copia(t);
  preparar(dir);
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stderr, motivo);
  assert.equal(fs.existsSync(path.join(dir, ".git")), false);
  assert.match(fs.readFileSync(path.join(dir, "README.md"), "utf8"), /^# Nome do projeto$/m);
});

test("init para sem alterar: pasta ainda chamada seed", opcao, (t) => {
  const { dir } = copia(t, "seed");
  assert.match(roda(dir, "init.mjs").stderr, /renomeie/);
  assert.equal(fs.existsSync(path.join(dir, ".git")), false);
});

test("init para sem alterar: repositório com commits que não nasceu da semente", opcao, (t) => {
  const { dir } = copia(t);
  git(dir, "init", "-q", "-b", "main");
  fs.writeFileSync(path.join(dir, "LICENSE"), "x");
  git(dir, "add", "LICENSE");
  git(dir, "commit", "-qm", "chore: base");
  git(dir, "config", "core.hooksPath", ".husky");
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stderr, /já tem commits/);
  assert.equal(git(dir, "config", "core.hooksPath"), ".husky");
  assert.equal(git(dir, "log", "--format=%s"), "chore: base");
});

test("init: git init feito à mão em outra branch, com algo no stage, nasce em main só com a semente", opcao, (t) => {
  const { dir } = copia(t);
  git(dir, "init", "-q", "-b", "master");
  fs.writeFileSync(path.join(dir, "velho.txt"), "x");
  git(dir, "add", "velho.txt");
  fs.rmSync(path.join(dir, "velho.txt"));
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(git(dir, "branch", "--show-current"), "main");
  assert.doesNotMatch(git(dir, "ls-files"), /velho/);
});

test("init: LICENSE entra; arquivos do sistema e de ferramenta local ficam fora", opcao, (t) => {
  const { dir } = copia(t);
  fs.mkdirSync(path.join(dir, ".claude"));
  for (const f of ["LICENSE", "Thumbs.db", "desktop.ini", ".claude/settings.local.json"]) fs.writeFileSync(path.join(dir, f), "x");
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const arquivos = git(dir, "ls-files");
  assert.match(arquivos, /^LICENSE$/m);
  assert.doesNotMatch(arquivos, /Thumbs|desktop\.ini|settings\.local/);
  assert.equal(git(dir, "status", "--porcelain"), "");
});

test("init: .git vazio dentro de outro repositório não mexe no de cima", opcao, (t) => {
  const { base, dir } = copia(t);
  git(base, "init", "-q", "-b", "main");
  fs.mkdirSync(path.join(dir, ".git"));
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 1, r.stdout);
  assert.equal(spawnSync("git", ["config", "--local", "core.hooksPath"], { cwd: base, env }).status, 1);
});

test("init.test no projeto já iniciado é pulado, não falha", opcao, (t) => {
  const { dir } = copia(t);
  assert.equal(roda(dir, "init.mjs").status, 0);
  const limpo = { ...env };
  delete limpo.NODE_TEST_CONTEXT;
  const r = spawnSync(process.execPath, ["--test", "scripts/init.test.mjs"], { cwd: dir, encoding: "utf8", env: limpo });
  assert.equal(r.status, 0, r.stdout);
  assert.match(r.stdout, /fail 0/);
});

test("init para sem alterar: HEAD em branch sem commit num repositório que tem histórico", opcao, (t) => {
  const { dir } = copia(t);
  git(dir, "init", "-q", "-b", "main");
  fs.writeFileSync(path.join(dir, "app.js"), "x");
  git(dir, "add", "app.js");
  git(dir, "commit", "-qm", "feat: app");
  git(dir, "switch", "-q", "--orphan", "nova");
  const antes = git(dir, "rev-parse", "main");
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stderr, /já tem commits/);
  assert.equal(git(dir, "rev-parse", "main"), antes);
  assert.equal(git(dir, "symbolic-ref", "--short", "HEAD"), "nova");
});

test("init para sem alterar: commit feito à mão antes do init não passa por projeto iniciado", opcao, (t) => {
  const { dir } = copia(t);
  git(dir, "init", "-q", "-b", "main");
  git(dir, "add", "-A");
  git(dir, "commit", "-qm", "chore: à mão");
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stderr, /já tem commits/);
});

test("init: .git vazio fora de qualquer repositório é completado", opcao, (t) => {
  const { dir } = copia(t);
  fs.mkdirSync(path.join(dir, ".git"));
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(git(dir, "log", "--format=%s"), "docs: inicia o projeto");
});

test("init para sem alterar: .git corrompido que ainda guarda histórico", opcao, (t) => {
  const { dir } = copia(t);
  git(dir, "init", "-q", "-b", "main");
  fs.writeFileSync(path.join(dir, "app.js"), "x");
  git(dir, "add", "app.js");
  git(dir, "commit", "-qm", "feat: app");
  const antes = git(dir, "rev-parse", "main");
  const head = path.join(dir, ".git/HEAD");
  fs.rmSync(head);
  fs.rmSync(path.join(dir, "app.js"));
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stderr, /git não reconhece/);
  assert.equal(fs.existsSync(head), false);
  assert.equal(fs.readFileSync(path.join(dir, ".git/refs/heads/main"), "utf8").trim(), antes);
});

test("init para sem alterar: pasta com o título do modelo como nome", opcao, (t) => {
  const { dir } = copia(t, "Nome do projeto");
  assert.match(roda(dir, "init.mjs").stderr, /nome do modelo/);
  assert.equal(fs.existsSync(path.join(dir, ".git")), false);
});

test("init para sem alterar: git sem nome e e-mail do autor", opcao, (t) => {
  const { base, dir } = copia(t);
  const global = path.join(base, "gitconfig");
  fs.writeFileSync(global, "[user]\n\tuseConfigOnly = true\n");
  const semAutor = { ...env, GIT_CONFIG_GLOBAL: global, GIT_CONFIG_NOSYSTEM: "1" };
  for (const v of ["GIT_AUTHOR_NAME", "GIT_AUTHOR_EMAIL", "GIT_COMMITTER_NAME", "GIT_COMMITTER_EMAIL", "EMAIL"]) delete semAutor[v];
  const r = spawnSync(process.execPath, [path.join(dir, "scripts/init.mjs")], { cwd: dir, encoding: "utf8", env: semAutor });
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stderr, /user\.name e user\.email.*Nada foi alterado/);
  assert.equal(fs.existsSync(path.join(dir, ".git")), false);
  assert.match(fs.readFileSync(path.join(dir, "README.md"), "utf8"), /^# Nome do projeto$/m);
});

test("init: o README iniciado não pede para iniciar de novo e a saída manda entrevistar", opcao, (t) => {
  const { dir } = copia(t);
  const r = roda(dir, "init.mjs");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /entrevistar o dono sobre o projeto/);
  assert.doesNotMatch(fs.readFileSync(path.join(dir, "README.md"), "utf8"), /inicie o projeto/);
});

test("init para sem alterar: só o e-mail configurado (o nome não é deduzido do sistema)", opcao, (t) => {
  const { base, dir } = copia(t);
  const global = path.join(base, "gitconfig");
  fs.writeFileSync(global, "[user]\n\temail = t@t\n");
  const semNome = { ...env, GIT_CONFIG_GLOBAL: global, GIT_CONFIG_NOSYSTEM: "1" };
  for (const v of ["GIT_AUTHOR_NAME", "GIT_AUTHOR_EMAIL", "GIT_COMMITTER_NAME", "GIT_COMMITTER_EMAIL", "EMAIL"]) delete semNome[v];
  const r = spawnSync(process.execPath, [path.join(dir, "scripts/init.mjs")], { cwd: dir, encoding: "utf8", env: semNome });
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stderr, /user.name e user.email/);
  assert.equal(fs.existsSync(path.join(dir, ".git")), false);
});
