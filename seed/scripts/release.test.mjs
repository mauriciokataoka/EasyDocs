// @ADR-0019
// Regressão: o bump deve considerar TODOS os commits desde a última tag (não só o mais recente).
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { semGitHerdado } from "./lib.mjs";
import { execFileSync } from "node:child_process";

semGitHerdado();
// os testes montam o próprio git: configuração de `git -c` de quem os chamou não entra
delete process.env.GIT_CONFIG_PARAMETERS;
delete process.env.GIT_CONFIG_COUNT;
const env = { ...process.env, GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t", GH_TOKEN: "invalido", GH_HOST: "invalido.test" };
function projeto(dir) {
  const sh = (c, ...a) => execFileSync(c, a, { cwd: dir, encoding: "utf8", env });
  fs.mkdirSync(path.join(dir, "scripts"), { recursive: true });
  fs.mkdirSync(path.join(dir, "docs"));
  for (const f of ["check.mjs", "release.mjs", "views.mjs", "lib.mjs", "tags.mjs"]) fs.copyFileSync(new URL(f, import.meta.url), path.join(dir, "scripts", f));
  fs.writeFileSync(path.join(dir, "docs/CHANGELOG.md"), "# CL\n\n## [Unreleased]\n");
  sh("node", "scripts/views.mjs");
  sh("git", "init", "-q", "-b", "main");
  sh("git", "config", "user.name", "t"); sh("git", "config", "user.email", "t@t");
  return sh;
}

test("release: feat antigo + fix recente => minor", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rel-"));
  const sh = projeto(dir);
  sh("git", "add", "-A"); sh("git", "commit", "-qm", "chore: base"); sh("git", "tag", "-a", "v0.1.0", "-m", "r");
  const cl = path.join(dir, "docs/CHANGELOG.md");
  fs.writeFileSync(cl, "# CL\n\n## [Unreleased]\n\n- x\n\n## [0.1.0] - 2026-01-01\n");
  for (const m of ["feat: a", "fix: b", "docs: c"]) { fs.appendFileSync(path.join(dir, "f"), m); sh("git", "add", "-A"); sh("git", "commit", "-qm", m); }
  sh("node", "scripts/release.mjs", "--no-push");
  assert.match(sh("git", "tag", "-l"), /v0\.2\.0/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("release: remoto que recusa tag não aborta; o release seguinte publica a pendente", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "rel2-"));
  const dir = path.join(base, "w"), bare = path.join(base, "r.git");
  const sh = projeto(dir);
  execFileSync("git", ["init", "-q", "--bare", "-b", "main", bare]);
  const hook = path.join(bare, "hooks/pre-receive");
  fs.writeFileSync(hook, '#!/bin/sh\nwhile read a b ref; do case "$ref" in refs/tags/*) exit 1;; esac; done\nexit 0\n', { mode: 0o755 });
  sh("git", "remote", "add", "origin", bare);
  sh("git", "add", "-A"); sh("git", "commit", "-qm", "feat: a");
  assert.match(sh("node", "scripts/release.mjs"), /tag v0\.1\.0 não publicada/);
  assert.equal(sh("git", "ls-remote", "--tags", "origin"), "");
  assert.equal(sh("git", "rev-parse", "HEAD"), sh("git", "rev-parse", "origin/main"));
  fs.rmSync(hook);
  // outra máquina publica a mesma tag como OUTRO objeto; a local continua aqui (não pode travar o release)
  const outro = path.join(base, "o");
  execFileSync("git", ["clone", "-q", bare, outro]);
  execFileSync("git", ["-c", "user.name=o", "-c", "user.email=o@o", "tag", "-a", "v0.1.0", "-m", "outra"], { cwd: outro });
  execFileSync("git", ["push", "-q", "origin", "v0.1.0"], { cwd: outro });
  assert.match(sh("node", "scripts/release.mjs"), /sem release/);
  execFileSync("git", ["push", "-q", "origin", ":refs/tags/v0.1.0"], { cwd: outro });
  sh("git", "tag", "-d", "v0.1.0"); // clone novo: a tag local se perdeu
  assert.match(sh("node", "scripts/release.mjs"), /tag pendente v0\.1\.0 publicada/);
  assert.match(sh("git", "ls-remote", "--tags", "origin"), /refs\/tags\/v0\.1\.0/);
  fs.rmSync(base, { recursive: true, force: true });
});

test("release: remoto adiantado, clone raso, sem remoto e check via npm", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "rel3-"));
  const dir = path.join(base, "w"), bare = path.join(base, "r.git"), outro = path.join(base, "o"), raso = path.join(base, "s");
  const sh = projeto(dir);
  const em = (d) => (c, ...a) => execFileSync(c, a, { cwd: d, encoding: "utf8", env, stdio: ["ignore", "pipe", "pipe"] });
  const commit = (s, d, m) => { fs.appendFileSync(path.join(d, "f"), m + "\n"); s("git", "add", "-A"); s("git", "commit", "-qm", m); };
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ version: "0.0.0", scripts: { check: "node scripts/check.mjs" } }) + "\n");
  commit(sh, dir, "feat: a");
  assert.match(sh("node", "scripts/release.mjs"), /sem remoto/);
  execFileSync("git", ["init", "-q", "--bare", "-b", "main", bare]);
  sh("git", "remote", "add", "origin", bare); sh("git", "push", "-q", "origin", "main");
  assert.match(sh("node", "scripts/release.mjs"), /tag pendente v0\.1\.0 publicada/);
  execFileSync("git", ["clone", "-q", bare, outro]);
  const o = em(outro); o("git", "config", "user.name", "t"); o("git", "config", "user.email", "t@t");
  commit(o, outro, "feat: b"); o("git", "push", "-q", "origin", "main");
  commit(sh, dir, "docs: c");
  assert.throws(() => sh("node", "scripts/release.mjs"), /atrás de origin\/main/);
  o("node", "scripts/release.mjs"); commit(o, outro, "docs: d"); o("git", "push", "-q", "origin", "main");
  execFileSync("git", ["clone", "-q", "--depth", "1", "file://" + bare.replace(/\\/g, "/"), raso]);
  const s = em(raso); s("git", "config", "user.name", "t"); s("git", "config", "user.email", "t@t");
  commit(s, raso, "fix: e");
  assert.match(s("node", "scripts/release.mjs"), /v0\.2\.1 \(patch\)/);
  assert.match(s("git", "ls-remote", "--tags", "origin"), /v0\.2\.1/);
  fs.rmSync(base, { recursive: true, force: true });
});
