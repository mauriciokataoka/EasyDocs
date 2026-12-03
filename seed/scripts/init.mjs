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
// tudo o que a semente entrega: é o que precisa estar na cópia e o que entra no primeiro commit
const ENTREGUES = [".editorconfig", ".gitattributes", ".gitignore", ...HOOKS,
  ".vscode/extensions.json", ".vscode/settings.json", ".vscode/snippets.code-snippets",
  "AGENTS.md", "README.md", "assets/.gitkeep",
  "docs/CHANGELOG.md", "docs/PRD.md", "docs/ROADMAP.md", "docs/adr/0000-template.md", "docs/adr/0001-objetivo-do-projeto.md",
  "docs/adr/INDEX.md", "docs/field-notes/INDEX.md", "docs/history/roadmap/INDEX.md",
  "docs/roadmap/R-001-confirmar-o-nome-do-projeto.md", "docs/roadmap/R-002-definir-o-remote.md",
  "docs/roadmap/R-003-decidir-o-objetivo-do-projeto.md",
  ...["check", "init", "lib", "new", "release", "tags", "views"].map((n) => `scripts/${n}.mjs`),
  ...["check", "init", "release", "tags", "views"].map((n) => `scripts/${n}.test.mjs`)];
const OPCIONAIS = ["CLAUDE.md", "LICENSE"]; // o dono pode acrescentar antes de iniciar; entram no commit
// do sistema ou de ferramenta local: podem estar na pasta e nunca entram no commit
const LOCAIS = new Set([".git", ".claude", ".maestri", ".DS_Store", "Thumbs.db", "desktop.ini"]);
const existe = (f) => fs.existsSync(path.join(root, f));
const listar = (dir = "") => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).filter((e) => !LOCAIS.has(e.name))
  .flatMap((e) => (e.isDirectory() ? listar(`${dir}${e.name}/`) : [dir + e.name]));
const real = (p) => fs.realpathSync.native(p);

// nada é alterado antes de todas as conferências
const topo = tenta("rev-parse", "--show-toplevel");
if (topo !== null && real(topo) !== real(root)) die(`esta pasta está dentro de outro repositório git (${topo}): copie a semente para fora dele. Nada foi alterado.`);
// um .git com conteúdo que o git não reconhece pode guardar histórico: "completar" commitaria por cima
const dotGit = path.join(root, ".git");
if (topo === null && fs.existsSync(dotGit) && !(fs.statSync(dotGit).isDirectory() && !fs.readdirSync(dotGit).length)) die("há um .git que o git não reconhece. Nada foi alterado: confira com o dono antes.");
// qualquer ref conta: com o HEAD numa branch sem commit, o commit do init cairia sobre o histórico de outra
const temCommit = topo !== null && Boolean(tenta("rev-list", "-n", "1", "--all"));
// iniciado = commit atual com a semente e já com o nome do projeto (um commit à mão antes do init não conta)
const iniciado = temCommit && tenta("cat-file", "-e", "HEAD:AGENTS.md") !== null && tenta("cat-file", "-e", "HEAD:scripts/init.mjs") !== null
  && !/^# Nome do projeto\r?$/m.test(tenta("show", "HEAD:README.md") ?? "");
if (!iniciado) {
  const parar = (m) => die(`${m} Nada foi alterado: confira com o dono antes.`);
  if (temCommit) parar("este repositório já tem commits e não é um projeto iniciado pela semente.");
  if (["seed", "Nome do projeto"].includes(path.basename(root))) parar("a pasta ainda tem o nome do modelo: renomeie com o nome do projeto.");
  // sem autor o commit falharia no fim, com tudo já alterado
  if (["GIT_AUTHOR_IDENT", "GIT_COMMITTER_IDENT"].some((v) => tenta("-c", "user.useConfigOnly=true", "var", v) === null)) parar("o git não sabe o autor dos commits: configure user.name e user.email com os dados do dono.");
  const faltam = ENTREGUES.filter((f) => !existe(f));
  if (faltam.length) parar(`cópia incompleta (copie a pasta inteira, inclusive os arquivos ocultos): falta ${faltam.join(", ")}.`);
  const conhecidos = new Set([...ENTREGUES, ...OPCIONAIS]);
  const estranhos = listar().filter((f) => !conhecidos.has(f));
  if (estranhos.length) parar(`há conteúdo que não veio da semente: ${estranhos.join(", ")}.`);
  if (existe("CLAUDE.md") && ler(path.join(root, "CLAUDE.md")).trim() !== "@AGENTS.md") parar("o CLAUDE.md desta pasta tem conteúdo próprio: ele só pode importar o AGENTS.md.");
  if (topo === null) git("init", "-q"); // também completa um .git vazio
  git("symbolic-ref", "HEAD", "refs/heads/main"); // vale também para um git init feito à mão em outra branch
}
git("config", "core.hooksPath", ".githooks");
// no macOS e na nuvem o hook sem permissão de execução é ignorado
for (const h of HOOKS) fs.chmodSync(path.join(root, h), 0o755);

if (iniciado) {
  console.log("✔ init: projeto já iniciado; hooks ativados neste clone.");
  process.exit(0);
}
const readme = path.join(root, "README.md");
// o pedido de início sai do README: num clone o projeto já está iniciado
fs.writeFileSync(readme, ler(readme).replace(/^# Nome do projeto$/m, () => `# ${path.basename(root)}`).replace(/^Projeto recém-copiado:.*\n\n/m, ""));
if (!existe("CLAUDE.md")) fs.writeFileSync(path.join(root, "CLAUDE.md"), "@AGENTS.md\n");
node("views.mjs");
git("read-tree", "--empty"); // nada que alguém tenha posto no stage antes entra junto
git("add", "-f", "--", ...ENTREGUES, ...OPCIONAIS.filter(existe));
git("update-index", "--chmod=+x", ...HOOKS);
node("check.mjs");
git("commit", "-q", "-m", "docs: inicia o projeto");
console.log("✔ init: projeto iniciado. Próximo passo: entrevistar o dono sobre o projeto, pelos itens de docs/ROADMAP.md na ordem de prioridade.");
