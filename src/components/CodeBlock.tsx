"use client";

import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/translations";

interface CodeBlockProps {
  code: string;
  output?: string;
  explanation?: string;
}

function getPlaygroundUrl(code: string): string {
  const encoded = encodeURIComponent(code);
  return `https://play.rust-lang.org/?version=stable&mode=debug&edition=2021&code=${encoded}`;
}

export default function CodeBlock({ code, output, explanation }: CodeBlockProps) {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <div className="my-4 rounded-lg overflow-hidden border border-gray-700">
      {/* Code */}
      <div className="bg-gray-900 p-4 relative">
        <div className="absolute top-2 right-3 text-xs text-gray-500 select-none">
          Rust
        </div>
        <pre className="text-sm md:text-base font-mono text-green-300 overflow-x-auto whitespace-pre leading-relaxed">
          {code}
        </pre>
      </div>

      {/* Output */}
      {output && (
        <div className="bg-gray-950 border-t border-gray-700 p-3">
          <div className="text-xs text-gray-500 mb-1">Output:</div>
          <pre className="text-sm font-mono text-orange-300 whitespace-pre">
            {output}
          </pre>
        </div>
      )}

      {/* Explanation */}
      {explanation && (
        <div className="bg-gray-800/50 border-t border-gray-700 p-3">
          <p className="text-sm text-gray-300 leading-relaxed">
            {explanation}
          </p>
        </div>
      )}

      {/* Run in Playground */}
      <div className="bg-gray-800/30 border-t border-gray-700 px-4 py-2">
        <a
          href={getPlaygroundUrl(code)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-sm text-white transition-colors"
        >
          &#9654; {t.runIt}
        </a>
      </div>
    </div>
  );
}
