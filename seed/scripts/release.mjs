#!/usr/bin/env node
// @ADR-0015 @ADR-0019
// Release automático SemVer (ADR 0015). Sem dependências; Node >= 18.
// Uso: node scripts/release.mjs [--bump major|minor|patch] [--no-push]
// Calcula o bump pelos Conventional Commits desde a última tag vX.Y.Z, move [Unreleased]
// do CHANGELOG, espelha os package.json, commita, cria a tag annotated e dá push.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8" }).trim();
const die = (m) => { console.error(`✘ release: ${m}`); process.exit(1); };

const branch = git("branch", "--show-current");
if (!["main", "master"].includes(branch)) die(`rode na main (branch atual: ${branch}) — código entra na main antes do release.`);
if (git("status", "--porcelain")) die("working tree suja — commite antes (o release só usa commits).");

const pkg = path.join(root, "package.json");
const hasNpmCheck = fs.existsSync(pkg) && JSON.parse(fs.readFileSync(pkg, "utf8")).scripts?.check;
execFileSync(hasNpmCheck ? "npm" : "node", hasNpmCheck ? ["run", "check"] : ["scripts/check.mjs"], { cwd: root, stdio: "inherit" });

const push = !process.argv.includes("--no-push");
const tenta = (cmd, args) => { try { return execFileSync(cmd, args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim(); } catch { return null; } };
/** Publica a tag de um commit já enviado: pelo git; se recusado (ex.: nuvem), pela API do GitHub. */
function publicarTag(nome, sha) {
  if (tenta("git", ["push", "origin", `refs/tags/${nome}`]) !== null) return true;
  const obj = tenta("gh", ["api", "repos/{owner}/{repo}/git/tags", "-f", `tag=${nome}`, "-f", `message=Release ${nome.slice(1)}`, "-f", `object=${sha}`, "-f", "type=commit", "--jq", ".sha"]);
  return obj !== null && tenta("gh", ["api", "repos/{owner}/{repo}/git/refs", "-f", `ref=refs/tags/${nome}`, "-f", `sha=${obj}`]) !== null;
}
const avisoTag = (nome, sha) => console.log(`⚠ tag ${nome} não publicada (commit ${sha.slice(0, 8)}). O próximo release numa máquina com permissão a publica; ou: git push origin ${nome}`);

// Releases cujo commit existe mas a tag não (ex.: feitos num ambiente que recusa tag): recria a local e publica.
const remotas = push ? tenta("git", ["ls-remote", "--tags", "origin"]) : null;
for (const linha of git("log", "--format=%H %s").split("\n")) {
  const m = /^([0-9a-f]+) chore\(release\): (v\d+\.\d+\.\d+)$/.exec(linha);
  if (!m) continue;
  const [, sha, nome] = m;
  if (tenta("git", ["rev-parse", "-q", "--verify", `refs/tags/${nome}`]) === null) git("tag", "-a", nome, sha, "-m", `Release ${nome.slice(1)}`);
  if (remotas !== null && !remotas.split("\n").some((l) => l.endsWith(`refs/tags/${nome}`))) {
    if (publicarTag(nome, sha)) console.log(`✔ tag pendente ${nome} publicada`); else avisoTag(nome, sha);
  }
}

const tag = tenta("git", ["describe", "--tags", "--abbrev=0", "--match", "v[0-9]*"]) ?? ""; // sem tag: base 0.0.0
const [maj, min, pat] = (tag.slice(1) || "0.0.0").split(".").map(Number);

let bump = arg("--bump");
if (!bump) {
  const log = git("log", tag ? `${tag}..HEAD` : "HEAD", "--format=%s%n%b%x00").split("\0").map((c) => c.trim()).filter(Boolean);
  for (const c of log) {
    const m = /^(\w+)(\([^)]*\))?(!)?:/.exec(c);
    if (!m || /^chore\(release\)/.test(c)) continue;
    if (m[3] || /^BREAKING[ -]CHANGE/m.test(c)) bump = "major";
    else if (m[1] === "feat" && bump !== "major") bump = "minor";
    else if (m[1] === "fix" && !bump) bump = "patch";
  }
}
if (!bump) { console.log("sem release: nenhum feat/fix/breaking desde a última tag."); process.exit(0); }
const next = !tag ? "0.1.0" : bump === "major" ? `${maj + 1}.0.0` : bump === "minor" ? `${maj}.${min + 1}.0` : `${maj}.${min}.${pat + 1}`;

const cl = path.join(root, "docs/CHANGELOG.md");
const text = fs.readFileSync(cl, "utf8");
if (!text.includes("## [Unreleased]")) die("CHANGELOG sem seção [Unreleased].");
const d = new Date();
const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
fs.writeFileSync(cl, text.replace("## [Unreleased]", `## [Unreleased]\n\n## [${next}] - ${date}`));

const manifests = [pkg, ...(fs.existsSync(path.join(root, "packages")) ? fs.readdirSync(path.join(root, "packages")).map((n) => path.join(root, "packages", n, "package.json")) : [])];
for (const m of manifests.filter(fs.existsSync)) {
  const j = JSON.parse(fs.readFileSync(m, "utf8"));
  if (!("version" in j)) continue;
  j.version = next;
  fs.writeFileSync(m, JSON.stringify(j, null, 2) + "\n");
  const lock = path.join(path.dirname(m), "package-lock.json");
  if (fs.existsSync(lock)) {
    const l = JSON.parse(fs.readFileSync(lock, "utf8"));
    l.version = next;
    if (l.packages?.[""]) l.packages[""].version = next;
    fs.writeFileSync(lock, JSON.stringify(l, null, 2) + "\n");
  }
}

git("add", "-A");
git("commit", "-m", `chore(release): v${next}`);
git("tag", "-a", `v${next}`, "-m", `Release ${next}`);
console.log(`✔ v${next} (${bump}) commitado e tagueado`);
if (push) {
  if (tenta("git", ["push", "--atomic", "origin", "HEAD", `refs/tags/v${next}`]) !== null) console.log("✔ push da branch e da tag");
  else {
    git("push", "origin", "HEAD"); // se a branch não sobe, o release falha de verdade
    const sha = git("rev-parse", "HEAD");
    if (publicarTag(`v${next}`, sha)) console.log("✔ push da branch; tag publicada"); else avisoTag(`v${next}`, sha);
  }
}
