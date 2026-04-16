"use client";

import { isValidElement, useState } from "react";
import { Box, IconButton, Tooltip } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const LINE_HEIGHT = 19.5;
const MAX_LINES = 20;
const VERTICAL_PADDING = 26;
const MAX_HEIGHT = LINE_HEIGHT * MAX_LINES + VERTICAL_PADDING;

const extract = (node) => {
  if (isValidElement(node)) {
    const { className = "", children } = node.props;
    const match = /language-(\w+)/.exec(className);
    return {
      language: match ? match[1] : undefined,
      code: typeof children === "string" ? children : String(children ?? ""),
    };
  }
  return {
    language: undefined,
    code: typeof node === "string" ? node : String(node ?? ""),
  };
};

const CodeBlock = ({ language, children }) => {
  const [copied, setCopied] = useState(false);
  const fromChild = extract(children);
  const lang = language || fromChild.language;
  const code = fromChild.code.replace(/\n$/, "");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <Box sx={{ flexShrink: 0, position: "relative" }}>
      <Tooltip title={copied ? "Copied" : "Copy"} placement="left">
        <IconButton
          onClick={handleCopy}
          size="small"
          aria-label="Copy code to clipboard"
          sx={{
            position: "absolute",
            top: 4,
            right: 22,
            zIndex: 1,
            color: "rgba(255,255,255,0.6)",
            backgroundColor: "rgba(0,0,0,0.3)",
            "&:hover": {
              color: "rgba(255,255,255,0.9)",
              backgroundColor: "rgba(0,0,0,0.5)",
            },
          }}
        >
          {copied ? (
            <CheckIcon sx={{ fontSize: 16 }} />
          ) : (
            <ContentCopyIcon sx={{ fontSize: 16 }} />
          )}
        </IconButton>
      </Tooltip>
      <SyntaxHighlighter
        language={lang}
        style={vscDarkPlus}
        wrapLines
        customStyle={{ margin: 0, maxHeight: MAX_HEIGHT, overflow: "auto" }}
      >
        {code}
      </SyntaxHighlighter>
    </Box>
  );
};

export default CodeBlock;
