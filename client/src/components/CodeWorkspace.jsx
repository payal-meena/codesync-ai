import Editor from "@monaco-editor/react";

export default function CodeWorkspace({ language, code, onChange }) {
  return (
    <div className="w-full lg:w-[60%] h-1/2 lg:h-full border-b lg:border-b-0 lg:border-r border-zinc-800/90 min-w-0">
      <Editor
        height="100%"
        theme="vs-dark"
        language={language}
        value={code}
        onChange={onChange}
        options={{
          fontSize: 14,
          fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
          minimap: { enabled: false },
          automaticLayout: true,
          padding: { top: 16 },
          scrollBeyondLastLine: false,
        }}
      />
    </div>
  );
}
