import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useState } from "react";

export default function CodeBlock({ language, value }) {

  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ position: "relative" }}>

      <button
        onClick={copyCode}
        style={{
          position: "absolute",
          right: 10,
          top: 10,
          padding: "5px 10px",
          background: "#444",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        {copied ? "Copied!" : "Copy"}
      </button>

      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{
          borderRadius: "10px",
          paddingTop: "40px"
        }}
      >
        {value}
      </SyntaxHighlighter>

    </div>
  );
}
