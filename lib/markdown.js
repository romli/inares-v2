// lib/markdown.js
import React from 'react';

export function parseMarkdownToJSX(markdownText) {
  if (!markdownText) return null;

  const lines = markdownText.split('\n');
  const elements = [];
  let currentListItems = [];

  const flushList = () => {
    if (currentListItems.length > 0) {
      elements.push(<ul key={`ul-${elements.length}`}>{currentListItems}</ul>);
      currentListItems = [];
    }
  };

  lines.forEach((line, index) => {
    line = line.trim();

    if (line.startsWith('### ')) {
      flushList();
      elements.push(<h3 key={index}>{line.substring(4)}</h3>);
    } else if (line.startsWith('## ')) {
      flushList();
      elements.push(<h2 key={index}>{line.substring(3)}</h2>);
    } else if (line.startsWith('# ')) {
      flushList();
      elements.push(<h1 key={index}>{line.substring(2)}</h1>);
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      currentListItems.push(<li key={index}>{parseInlineMarkdown(line.substring(2))}</li>);
    } else if (line === '') {
      flushList();
    } else if (line !== '') {
      flushList();
      elements.push(<p key={index}>{parseInlineMarkdown(line)}</p>);
    }
  });

  flushList();

  return <>{elements}</>;
}

function parseInlineMarkdown(text) {
  // Bold: **text**
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  // Italic: *text*
  text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');
  // Links: [text](url)
  text = text.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

  return <span dangerouslySetInnerHTML={{ __html: text }} />;
}
