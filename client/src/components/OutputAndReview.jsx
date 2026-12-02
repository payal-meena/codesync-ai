import ReactMarkdown from "react-markdown";
import { Terminal, Cpu } from "lucide-react";

export default function OutputAndReview({ output, aiFeedback }) {
  return (
    <div className="w-full lg:w-[40%] h-1/2 lg:h-full flex flex-col bg-[#111113] overflow-hidden min-w-0">
      {/* Console Output */}
      <div className="h-[35%] p-4 border-b border-zinc-800/90 flex flex-col min-h-0">
        <h2 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2 flex items-center gap-1.5 shrink-0">
          <Terminal size={13} /> Output
        </h2>
        <pre className="flex-1 bg-[#0D0D0F] p-3 rounded-lg text-xs font-mono text-zinc-200 whitespace-pre-wrap overflow-y-auto border border-zinc-800/80">
          {output}
        </pre>
      </div>

      {/* AI Code Evaluation */}
      <div className="h-[65%] p-4 flex flex-col min-h-0">
        <h2 className="text-[11px] font-mono uppercase tracking-wider text-amber-400/90 mb-2 flex items-center gap-1.5 shrink-0">
          <Cpu size={13} /> Code Analysis & Complexity
        </h2>
        <div className="flex-1 bg-[#0D0D0F] p-4 rounded-lg text-xs text-zinc-300 overflow-y-auto border border-zinc-800/80 space-y-2 leading-relaxed">
          {aiFeedback ? (
            <ReactMarkdown
              components={{
                h3: ({ node, ...props }) => <h3 className="text-zinc-100 font-semibold text-sm mt-3 mb-1" {...props} />,
                strong: ({ node, ...props }) => <strong className="text-amber-400 font-medium" {...props} />,
                ul: ({ node, ...props }) => <ul className="list-disc pl-4 space-y-1 text-zinc-300" {...props} />,
              }}
            >
              {aiFeedback}
            </ReactMarkdown>
          ) : (
            <p className="text-zinc-600 font-mono text-xs">
              // Run &quot;Evaluate Code&quot; to generate Big-O analysis and review notes.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
