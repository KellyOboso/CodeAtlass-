import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { CodeExample } from '../types/roadmap';
import { tokenizeCodeLine, type TokenKind } from '../utils/syntaxHighlight';

interface CodeBlockProps {
  example: CodeExample;
}

const TOKEN_CLASS: Record<TokenKind, string> = {
  plain: 'text-slate-200',
  comment: 'text-slate-500 italic',
  string: 'text-emerald-300',
  keyword: 'text-sky-300 font-medium',
  number: 'text-amber-300',
  function: 'text-indigo-300',
  type: 'text-cyan-200',
  tag: 'text-sky-400',
  operator: 'text-slate-400',
};

export function CodeBlock({ example }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const lines = example.code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard permissions
      const textarea = document.createElement('textarea');
      textarea.value = example.code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-sky-400/15 bg-[#050A15]">
      <div className="flex items-center justify-between border-b border-sky-400/10 bg-[#0A1328]/80 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono min-w-0">
          <span className="truncate text-slate-200">{example.filename}</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-sky-300/80 uppercase tracking-wider text-[11px]">
            {example.language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Code copied to clipboard' : 'Copy code snippet'}
          className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/20 bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-200 transition-colors duration-150 hover:bg-sky-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-300">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4 text-[13px] leading-relaxed font-mono">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => {
              const tokens = tokenizeCodeLine(line, example.language);
              return (
                <tr key={idx} className="align-top">
                  <td
                    aria-hidden="true"
                    className="select-none pr-4 text-right text-xs text-slate-600 tabular-nums w-8"
                  >
                    {idx + 1}
                  </td>
                  <td className="whitespace-pre">
                    {tokens.map((tok, tokIdx) => (
                      <span key={tokIdx} className={TOKEN_CLASS[tok.kind]}>
                        {tok.text}
                      </span>
                    ))}
                    {line === '' ? '\u00A0' : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
