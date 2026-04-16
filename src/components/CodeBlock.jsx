import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const CodeBlock = ({ language, children }) => {
  return (
    <SyntaxHighlighter language={language} style={vscDarkPlus} wrapLines>
      {children}
    </SyntaxHighlighter>
  );
};

export default CodeBlock;
