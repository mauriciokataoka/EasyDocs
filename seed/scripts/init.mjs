#!/usr/bin/env node
// @ADR-0022
// Liga um projeto novo, copiado de seed/: faz só o que a cópia da pasta não leva (repositório git, hooks,
// nome do projeto, CLAUDE.md e primeiro commit). Pode ser rodado de novo. Sem dependências; Node >= 18.
// Uso: node scripts/init.mjs
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { ler, semGitHerdado } from "./lib.mjs";

semGitHerdado();
const root = fs.realpathSync(path.join(path.dirname(fileURLToPath(import.meta.url)), ".."));
const die = (m) => { console.error(`✘ init: ${m}`); process.exit(1); };
process.on("uncaughtException", (e) => die(String(e.stderr || e.message).trim()));
const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const tenta = (...a) => { try { return git(...a); } catch { return null; } };
const node = (script) => execFileSync(process.execPath, [path.join("scripts", script)], { cwd: root, stdio: "inherit" });
const HOOKS = [".githooks/pre-commit", ".githooks/pre-push"];
// o que a semente traz na raiz, mais o que o sistema ou o dono costumam acrescentar antes de começar
const ESPERADOS = new Set([".editorconfig", ".git", ".gitattributes", ".githooks", ".gitignore", ".vscode",
  "AGENTS.md", "CLAUDE.md", "LICENSE", "README.md", "assets", "docs", "scripts",
  ".DS_Store", "Thumbs.db", "desktop.ini", ".claude", ".maestri"]);

if (!fs.existsSync(path.join(root, ".git"))) {
  const fora = tenta("rev-parse", "--show-toplevel");
  if (fora !== null) die(`esta pasta está dentro de outro repositório git (${fora}): copie a semente para fora dele. Nada foi alterado.`);
}
const iniciado = tenta("rev-parse", "-q", "--verify", "HEAD") !== null && fs.existsSync(path.join(root, ".git"));
if (!iniciado) {
  const estranhos = fs.readdirSync(root).filter((n) => !ESPERADOS.has(n));
  if (estranhos.length) die(`há conteúdo que não veio da semente: ${estranhos.join(", ")}. Nada foi alterado: confira com o dono antes.`);
  if (!fs.existsSync(path.join(root, ".git"))) git("init", "-q", "-b", "main");
}
git("config", "core.hooksPath", ".githooks");
// no macOS e na nuvem o hook sem permissão de execução é ignorado
for (const h of HOOKS) fs.chmodSync(path.join(root, h), 0o755);

if (iniciado) {
  console.log("✔ init: repositório já iniciado; hooks ativados neste clone.");
  process.exit(0);
}
const readme = path.join(root, "README.md");
if (fs.existsSync(readme)) fs.writeFileSync(readme, ler(readme).replace(/^# Nome do projeto$/m, () => `# ${path.basename(root)}`));
const claude = path.join(root, "CLAUDE.md");
if (!fs.existsSync(claude)) fs.writeFileSync(claude, "@AGENTS.md\n");
node("views.mjs");
git("add", "-A");
git("update-index", "--chmod=+x", ...HOOKS);
node("check.mjs");
git("commit", "-q", "-m", "docs: inicia o projeto");
console.log("✔ init: projeto iniciado. Próximo passo: perguntar ao dono qual item de docs/ROADMAP.md fazer primeiro.");
