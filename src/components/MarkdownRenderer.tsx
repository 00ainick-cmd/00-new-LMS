'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, vs } from 'react-syntax-highlighter/dist/cjs/styles/prism';
import Image from 'next/image';

interface MarkdownRendererProps {
  content: string;
  isTerminalTheme?: boolean;
}

// Custom terminal theme for syntax highlighting
const terminalTheme = {
  'code[class*="language-"]': {
    color: '#33ff33',
    background: 'none',
    fontFamily: "'VT323', Consolas, Monaco, 'Andale Mono', 'Ubuntu Mono', monospace",
    fontSize: '1em',
    textAlign: 'left',
    whiteSpace: 'pre',
    wordSpacing: 'normal',
    wordBreak: 'normal',
    wordWrap: 'normal',
    lineHeight: '1.5',
    tabSize: 4,
    hyphens: 'none',
  },
  'pre[class*="language-"]': {
    color: '#33ff33',
    background: '#0a1a0a',
    fontFamily: "'VT323', Consolas, Monaco, 'Andale Mono', 'Ubuntu Mono', monospace",
    fontSize: '1em',
    textAlign: 'left',
    whiteSpace: 'pre',
    wordSpacing: 'normal',
    wordBreak: 'normal',
    wordWrap: 'normal',
    lineHeight: '1.5',
    tabSize: 4,
    hyphens: 'none',
    padding: '1em',
    margin: '0.5em 0',
    overflow: 'auto',
    borderRadius: '0.3em',
  },
  comment: { color: '#1a5a1a' },
  prolog: { color: '#1a5a1a' },
  doctype: { color: '#1a5a1a' },
  cdata: { color: '#1a5a1a' },
  punctuation: { color: '#33ff33' },
  property: { color: '#00ff00' },
  tag: { color: '#00ff00' },
  boolean: { color: '#00ff00' },
  number: { color: '#00ff00' },
  constant: { color: '#00ff00' },
  symbol: { color: '#00ff00' },
  deleted: { color: '#ff3333' },
  selector: { color: '#33ff33' },
  'attr-name': { color: '#33ff33' },
  string: { color: '#66ff66' },
  char: { color: '#66ff66' },
  builtin: { color: '#66ff66' },
  inserted: { color: '#66ff66' },
  operator: { color: '#33ff33' },
  entity: { color: '#33ff33', cursor: 'help' },
  url: { color: '#33ff33' },
  '.language-css .token.string': { color: '#33ff33' },
  '.style .token.string': { color: '#33ff33' },
  atrule: { color: '#00ff00' },
  'attr-value': { color: '#00ff00' },
  keyword: { color: '#00ff00' },
  function: { color: '#33ff33' },
  'class-name': { color: '#00ff00' },
  regex: { color: '#66ff66' },
  important: { color: '#00ff00', fontWeight: 'bold' },
  variable: { color: '#33ff33' },
  bold: { fontWeight: 'bold' },
  italic: { fontStyle: 'italic' },
};

export default function MarkdownRenderer({ content, isTerminalTheme = false }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      components={{
        code({ className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || '');
          const isInline = !match;

          if (isInline) {
            return (
              <code
                className={`${
                  isTerminalTheme
                    ? 'bg-terminal-dim text-phosphor-green'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
                } px-1.5 py-0.5 rounded text-sm`}
                {...props}
              >
                {children}
              </code>
            );
          }

          return (
            <SyntaxHighlighter
              style={isTerminalTheme ? terminalTheme : oneDark}
              language={match[1]}
              PreTag="div"
            >
              {String(children).replace(/\n$/, '')}
            </SyntaxHighlighter>
          );
        },
        img({ src, alt, ...props }) {
          if (!src) return null;

          return (
            <span className="block my-4">
              <Image
                src={src}
                alt={alt || ''}
                width={800}
                height={600}
                className="rounded-lg max-w-full h-auto"
                style={{ width: '100%', height: 'auto' }}
                unoptimized={src.includes('githubusercontent.com')}
              />
            </span>
          );
        },
        a({ href, children, ...props }) {
          return (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${
                isTerminalTheme
                  ? 'text-phosphor-glow hover:text-phosphor-green'
                  : 'text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300'
              } underline`}
              {...props}
            >
              {children}
            </a>
          );
        },
        table({ children, ...props }) {
          return (
            <div className="overflow-x-auto my-4">
              <table
                className={`min-w-full ${
                  isTerminalTheme ? 'border-phosphor-green' : 'border-gray-300 dark:border-gray-600'
                }`}
                {...props}
              >
                {children}
              </table>
            </div>
          );
        },
        th({ children, ...props }) {
          return (
            <th
              className={`px-4 py-2 text-left font-semibold ${
                isTerminalTheme
                  ? 'bg-terminal-dim border border-phosphor-green'
                  : 'bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600'
              }`}
              {...props}
            >
              {children}
            </th>
          );
        },
        td({ children, ...props }) {
          return (
            <td
              className={`px-4 py-2 ${
                isTerminalTheme
                  ? 'border border-phosphor-green'
                  : 'border border-gray-300 dark:border-gray-600'
              }`}
              {...props}
            >
              {children}
            </td>
          );
        },
        blockquote({ children, ...props }) {
          return (
            <blockquote
              className={`border-l-4 pl-4 my-4 italic ${
                isTerminalTheme
                  ? 'border-phosphor-green bg-terminal-dim/50 py-2'
                  : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/50 py-2'
              }`}
              {...props}
            >
              {children}
            </blockquote>
          );
        },
        hr({ ...props }) {
          return (
            <hr
              className={`my-8 ${
                isTerminalTheme ? 'border-phosphor-green' : 'border-gray-300 dark:border-gray-600'
              }`}
              {...props}
            />
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
