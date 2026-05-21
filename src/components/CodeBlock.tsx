interface CodeBlockProps {
  code: string;
  output?: string;
  explanation?: string;
}

export default function CodeBlock({ code, output, explanation }: CodeBlockProps) {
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
    </div>
  );
}
