/** Code split into [kind, text] pieces, as few as the colours need. They always join back to exactly the code given. */
const RULES = {
  python: [
    ["comment", /#.*/], ["string", /"""[\s\S]*?"""|f?"(?:\\.|[^"\\\n])*"/], ["mark", /@[\w.]+/],
    ["key", /\b(?:from|import|class|def|async|await|return|if|for|in|try|except|raise|or|and|not)\b/],
    ["value", /\b(?:None|True|False|\d+)\b/],
  ],
  js: [
    ["comment", /(?<!:)\/\/.*/], ["string", /`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"/],
    ["key", /\b(?:import|from|const|function|async|await|return|if|try|catch|throw|new)\b/],
    ["value", /\b(?:null|true|false|\d+)\b/],
  ],
  json: [["name", /"[^"\n]*"(?=\s*:)/], ["string", /"(?:\\.|[^"\\\n])*"/], ["value", /\b(?:null|true|false|\d+)\b/]],
  http: [["value", /^HTTP\/1\.1 .*/], ["name", /^[\w-]+(?=:)/m], ["string", /"[^"\n]*"/]],
  shell: [["comment", /#.*/], ["string", /"[^"\n]*"/], ["mark", /\s--?[a-z][\w-]*/]],
  text: [["string", /\[[^\]\n]*\]/], ["mark", /https:\/\/\S+/]],
};

const READY = Object.fromEntries(Object.entries(RULES).map(([lang, rules]) =>
  [lang, new RegExp(rules.map(([kind, rule]) => `(?<${kind}>${rule.source})`).join("|"), "gm")]));

export function highlight(code, lang) {
  const pieces = [];
  let at = 0;
  for (const found of code.matchAll(READY[lang])) {
    if (found.index > at) pieces.push(["", code.slice(at, found.index)]);
    pieces.push([Object.keys(found.groups).find((kind) => found.groups[kind] !== undefined), found[0]]);
    at = found.index + found[0].length;
  }
  if (at < code.length) pieces.push(["", code.slice(at)]);
  return pieces;
}
