'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({children}) => <h1 className="text-2xl font-bold text-purple-400 mt-6 mb-3">{children}</h1>,
        h2: ({children}) => <h2 className="text-xl font-bold text-purple-300 mt-5 mb-2">{children}</h2>,
        h3: ({children}) => <h3 className="text-lg font-semibold text-orange-300 mt-4 mb-2">{children}</h3>,
        p: ({children}) => <p className="text-gray-300 leading-relaxed mb-3">{children}</p>,
        ul: ({children}) => <ul className="list-disc list-inside space-y-1 text-gray-300 mb-3">{children}</ul>,
        ol: ({children}) => <ol className="list-decimal list-inside space-y-1 text-gray-300 mb-3">{children}</ol>,
        li: ({children}) => <li className="ml-2">{children}</li>,
        strong: ({children}) => <strong className="text-orange-400 font-bold">{children}</strong>,
        code: ({children, className}) => {
          const isBlock = className?.includes('language-');
          if (isBlock) {
            return <pre className="bg-gray-900 border border-gray-700 rounded-lg p-4 my-3 overflow-x-auto"><code className="text-green-400 text-sm font-mono">{children}</code></pre>;
          }
          return <code className="bg-gray-800 text-orange-300 px-1.5 py-0.5 rounded text-sm font-mono">{children}</code>;
        },
        pre: ({children}) => <>{children}</>,
        blockquote: ({children}) => <blockquote className="border-l-4 border-purple-500 pl-4 my-3 text-gray-400 italic">{children}</blockquote>,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
