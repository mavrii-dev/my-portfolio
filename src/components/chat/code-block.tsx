"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

const KEYWORDS = new Set(
  [
    "const",
    "let",
    "var",
    "function",
    "return",
    "if",
    "else",
    "elif",
    "for",
    "while",
    "import",
    "from",
    "export",
    "default",
    "class",
    "def",
    "await",
    "async",
    "with",
    "as",
    "in",
    "is",
    "not",
    "and",
    "or",
    "try",
    "except",
    "finally",
    "raise",
    "yield",
    "lambda",
    "pass",
    "None",
    "True",
    "False",
    "self",
    "new",
    "type",
    "interface",
    "extends",
    "implements",
    "throws",
    "throw",
    "catch",
    "switch",
    "case",
    "break",
    "continue",
    "public",
    "private",
    "static",
    "void",
    "int",
    "float",
    "str",
    "bool",
    "list",
    "dict",
    "print",
    "return",
  ],
);

type Token = { value: string; kind?: TokenKind };
type TokenKind = "comment" | "string" | "number" | "keyword" | "function";

const TOKEN_PATTERN =
  /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(\d+(?:\.\d+)?)\b|([A-Za-z_]\w*)(?=\s*\()|\b([A-Za-z_]\w*)\b/g;

function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  TOKEN_PATTERN.lastIndex = 0;
  while ((match = TOKEN_PATTERN.exec(code)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ value: code.slice(lastIndex, match.index) });
    }

    const [, comment, string, number, call, identifier] = match;
    if (comment) tokens.push({ value: comment, kind: "comment" });
    else if (string) tokens.push({ value: string, kind: "string" });
    else if (number) tokens.push({ value: number, kind: "number" });
    else if (call) tokens.push({ value: call, kind: "function" });
    else if (identifier) {
      tokens.push({
        value: identifier,
        kind: KEYWORDS.has(identifier) ? "keyword" : undefined,
      });
    }

    lastIndex = TOKEN_PATTERN.lastIndex;
  }

  if (lastIndex < code.length) {
    tokens.push({ value: code.slice(lastIndex) });
  }

  return tokens;
}

const KIND_CLASS: Record<TokenKind, string> = {
  comment: "code-token-comment",
  string: "code-token-string",
  number: "code-token-number",
  keyword: "code-token-keyword",
  function: "code-token-function",
};

export function CodeBlock({
  code,
  language,
}: {
  code: string;
  language: string;
}) {
  const [copied, setCopied] = useState(false);
  const tokens = useMemo(() => tokenize(code), [code]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard may be unavailable; the code stays selectable.
    }
  }

  return (
    <div className="code-shell my-3">
      <div className="flex items-center justify-between border-b border-[color:var(--code-line)] px-3 py-1.5">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[color:var(--code-comment)]">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy code"
          className="inline-flex items-center gap-1 rounded px-1.5 py-1 font-mono text-[0.58rem] text-[color:var(--code-comment)] transition-colors hover:bg-white/5 hover:text-[color:var(--code-text)]"
        >
          {copied ? (
            <Check className="size-3" aria-hidden="true" />
          ) : (
            <Copy className="size-3" aria-hidden="true" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>
          {tokens.map((token, index) =>
            token.kind ? (
              <span key={index} className={KIND_CLASS[token.kind]}>
                {token.value}
              </span>
            ) : (
              <span key={index}>{token.value}</span>
            ),
          )}
        </code>
      </pre>
    </div>
  );
}
