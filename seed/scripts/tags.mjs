#!/usr/bin/env node
// @ADR-0012
// Valida a rastreabilidade código↔docs: toda entidade pública precisa de @ADR-NNNN, @PRD ou @ROADMAP R-NNN
// (acima dela ou no cabeçalho do arquivo, que cobre o módulo). Sem dependências; Node >= 18.
// Config opcional `.taglintrc` (JSON): { "include": ["src"], "exclude": ["gerado"] }  — padrão: include ["src"].
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const cfg = { include: ["src"], exclude: [], ...(fs.existsSync(path.join(root, ".taglintrc")) ? JSON.parse(fs.readFileSync(path.join(root, ".taglintrc"), "utf8")) : {}) };
const PUBLIC = [
  [/\.(?:[cm]?[jt]sx?)$/, /^\s*export\s+(?:default\s+)?(?:async\s+)?(?:function\*?|class|const|let|var|interface|type|enum)\b/],
  [/\.py$/, /^(?:async\s+def|def|class)\s+[A-Za-z]/],
  [/\.go$/, /^(?:func\s+(?:\([^)]*\)\s*)?[A-Z]|type\s+[A-Z])/],
  [/\.rs$/, /^\s*pub(?:\([^)]*\))?\s+(?:async\s+)?(?:fn|struct|enum|trait|mod|const|type)\b/],
  // Delphi: só a seção interface da unit é pública (ver seçãoPublica); declaração antecipada e `class of` não contam
  [/\.(?:pas|dpr)$/i, /^(?:(?:procedure|function)\s+[A-Za-z_]|\s*(?:type\s+)?[A-Za-z_]\w*(?:<[^>]*>)?\s*=\s*(?:(?:packed\s+)?(?:class|record|object)\b(?!\s*(?:;|of\b))|(?:interface|dispinterface)\b(?!\s*;)|\())/i],
];
const TAG = /@(?:ADR-\d{4}|PRD|ROADMAP\s+R-\d+)\b/;
const COMMENTISH = /^\s*(?:$|\/\/|\/\*|\*|#|@|"""|''')/;
const errors = [];

// O texto de comentário de cada linha: tag dentro de string ou de regex não conta. Não é um analisador da
// linguagem: na dúvida aceita (barrar código válido é pior). Strings são lidas só dentro da linha; entre linhas
// valem apenas o bloco /* */ e as aspas triplas do Python.
function comentarios(lines, ext) {
  const py = ext === ".py";
  const pas = /^\.(?:pas|dpr)$/i.test(ext);
  const codigo = []; // a linha tem algo fora de comentário (Delphi: decide se a linha acima é só comentário)
  // em Rust o apóstrofo também marca lifetime: só vale como literal de um caractere
  // em Delphi a string é só entre apóstrofos, com '' dentro, e a barra invertida não escapa nada
  const texto1 = pas ? /^'(?:[^']|'')*'/ : ext === ".rs" ? /^(?:"(?:\\.|[^"\\])*"|'(?:\\[^']+|[^'\\])')/ : /^(["'`])(?:\\.|(?!\1)[^\\])*\1/;
  let aberto = null; // { fim, conta }: bloco ou aspas triplas ainda abertos
  const textos = lines.map((l, n) => {
    let texto = "", i = 0;
    codigo[n] = false;
    while (i < l.length) {
      if (aberto) {
        const k = l.indexOf(aberto.fim, i);
        if (aberto.conta) texto += ` ${l.slice(i, k < 0 ? l.length : k)}`;
        if (k < 0) break;
        i = k + aberto.fim.length;
        aberto = null;
        continue;
      }
      const resto = l.slice(i), antes = l.slice(0, i);
      if (py ? l[i] === "#" : resto.startsWith("//")) return `${texto} ${resto}`;
      if (pas && (resto.startsWith("{") || resto.startsWith("(*"))) {
        const fim = resto.startsWith("{") ? "}" : "*)";
        // {$...} e (*$...*) são diretivas do compilador, não comentário
        aberto = { fim, conta: resto[fim === "}" ? 1 : 2] !== "$" }; i += fim === "}" ? 1 : 2; continue;
      }
      const triplo = py ? /^("""|''')/.exec(resto)?.[1] : undefined;
      // docstring: antes, na linha, só um prefixo de string (ou o ":" do def)
      if (triplo) { aberto = { fim: triplo, conta: /(?:^|:)\s*[rRuUbBfF]{0,2}$/.test(antes) }; i += 3; continue; }
      if (!py && !pas && resto.startsWith("/*")) { aberto = { fim: "*/", conta: true }; i += 2; continue; }
      const literal = texto1.exec(resto)
        ?? (!py && !pas && /(?:^|[(,=:[!&|?{};]|=>|\breturn)\s*$/.test(antes) ? /^\/(?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\[])+\//.exec(resto) : null);
      if (literal || /\S/.test(l[i])) codigo[n] = true;
      i += literal ? literal[0].length : 1;
    }
    return texto;
  });
  return { textos, codigo };
}

// Delphi: as declarações públicas da unit ficam entre `interface` e `implementation`
function secaoPublica(lines, ext) {
  if (!/^\.(?:pas|dpr)$/i.test(ext)) return () => true;
  const ini = lines.findIndex((l) => /^\s*interface\s*(?:\/\/.*|\{[^}]*\}|\(\*.*?\*\))?\s*$/i.test(l));
  if (ini < 0) return () => false;
  const fim = lines.findIndex((l, i) => i > ini && /^\s*implementation\b/i.test(l));
  return (i) => i > ini && (fim < 0 || i < fim);
}

const adrIds = fs.existsSync(path.join(root, "docs/adr")) ? new Set(fs.readdirSync(path.join(root, "docs/adr")).map((n) => /^\d{4}/.exec(n)?.[0]).filter(Boolean)) : null;
// um arquivo por item: o ID está no nome do arquivo
const itens = ["docs/roadmap", "docs/history/roadmap"].flatMap((d) => (fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d)) : []));

function files(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (cfg.exclude.some((x) => path.relative(root, p).startsWith(x)) || ["node_modules", ".git", "dist", "build"].includes(e.name)) continue;
    if (e.isDirectory()) files(p, out);
    else if (e.isFile() && !/(\.|_)(test|spec)\b|^test_/.test(e.name)) out.push(p);
  }
  return out;
}

for (const f of cfg.include.flatMap((d) => files(path.join(root, d)))) {
  const rule = PUBLIC.find(([ext]) => ext.test(f));
  if (!rule) continue;
  const lines = fs.readFileSync(f, "utf8").split(/\r?\n/);
  const rel = path.relative(root, f);
  // referências inexistentes
  lines.forEach((l, i) => {
    for (const m of l.matchAll(/@ADR-(\d{4})\b/g)) if (adrIds && !adrIds.has(m[1])) errors.push(`${rel}:${i + 1}: @ADR-${m[1]} não existe em docs/adr/`);
    for (const m of l.matchAll(/@ROADMAP\s+(R-\d+)\b/g)) if (!itens.some((n) => n.startsWith(`${m[1]}-`))) errors.push(`${rel}:${i + 1}: ${m[1]} não existe no ROADMAP nem em docs/history/roadmap/`);
  });
  const ext = path.extname(f), pas = /^\.(?:pas|dpr)$/i.test(ext);
  const { textos: nota, codigo } = comentarios(lines, ext);
  const publica = secaoPublica(lines, ext);
  // linha que pode estar entre a tag e a entidade: comentário, linha vazia e, no Delphi, atributo [Assim]
  const soComentario = (j) => (pas ? !codigo[j] || /^\s*\[/.test(lines[j]) : COMMENTISH.test(lines[j]));
  if (nota.slice(0, 15).some((l) => TAG.test(l))) continue; // cabeçalho cobre o módulo
  lines.forEach((l, i) => {
    // no Delphi, código comentado dentro de { } ou (* *) não é declaração
    if (!rule[1].test(l) || !publica(i) || (pas && !codigo[i])) return;
    let j = i - 1;
    const above = [];
    while (j >= 0 && i - j <= 8 && soComentario(j)) above.push(nota[j--]);
    const below = f.endsWith(".py") ? nota.slice(i + 1, i + 5) : [];
    if (![...above, ...below].some((x) => TAG.test(x))) errors.push(`${rel}:${i + 1}: entidade pública sem @ADR-NNNN, @PRD ou @ROADMAP R-NNN em comentário: ${l.trim().slice(0, 60)}`);
  });
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
