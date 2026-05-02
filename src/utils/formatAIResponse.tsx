import React from 'react';

/**
 * Formats AI response text (which may contain markdown) into nicely formatted HTML
 */
export function formatAIResponse(text: string): React.ReactNode {
  if (!text) return null;

  // Split by lines first to handle lists better
  const lines = text.split('\n');
  const blocks: Array<{ type: 'heading' | 'list' | 'paragraph' | 'table'; content: string; level?: number; isOrdered?: boolean; tableData?: string[][] }> = [];
  let currentParagraph: string[] = [];
  let currentList: string[] = [];
  let currentTable: string[] = [];
  let listType: 'unordered' | 'ordered' | null = null;

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      blocks.push({
        type: 'paragraph',
        content: currentParagraph.join('\n'),
      });
      currentParagraph = [];
    }
  };

  const flushList = () => {
    if (currentList.length > 0) {
      blocks.push({
        type: 'list',
        content: currentList.join('\n'),
        isOrdered: listType === 'ordered',
      });
      currentList = [];
      listType = null;
    }
  };

  const flushTable = () => {
    if (currentTable.length > 0) {
      // Parse table rows
      const rows: string[][] = [];
      let hasHeader = false;
      
      for (let i = 0; i < currentTable.length; i++) {
        const row = currentTable[i];
        const trimmed = row.trim();
        
        // Skip separator rows (containing ---, ===, or :---:)
        if (trimmed.match(/^\|[\s\-:=|]+\|$/) || trimmed.match(/^[\s\-:=|]+$/)) {
          // If we haven't seen a header yet and this is a separator, mark next row as header
          if (i === 1 && rows.length === 1) {
            hasHeader = true;
          }
          continue;
        }
        
        // Parse cells by splitting on | and trimming
        const cells = trimmed
          .split('|')
          .map(cell => cell.trim())
          .filter(cell => cell.length > 0);
        
        if (cells.length > 0) {
          rows.push(cells);
        }
      }
      
      if (rows.length > 0) {
        blocks.push({
          type: 'table',
          content: '',
          tableData: rows,
        });
      }
      currentTable = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    
    // Check for horizontal rule
    if (trimmed.match(/^([-*_])\1{2,}$/)) {
      flushParagraph();
      flushList();
      flushTable();
      blocks.push({ type: 'paragraph', content: '---' }); // We'll render this as an <hr/>
      continue;
    }

    // Check for heading
    if (trimmed.match(/^#{1,6}\s+/)) {
      flushParagraph();
      flushList();
      flushTable();
      const level = trimmed.match(/^(#{1,6})/)?.[1].length || 1;
      blocks.push({
        type: 'heading',
        content: trimmed.replace(/^#{1,6}\s+/, ''),
        level,
      });
      continue;
    }

    // Check for table row (starts with |)
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      flushParagraph();
      flushList();
      currentTable.push(trimmed);
      continue;
    }

    // Check for list item
    if (trimmed.match(/^[-*•]\s+/) || trimmed.match(/^\d+\.\s+/)) {
      flushParagraph();
      flushTable();
      const isOrdered = trimmed.match(/^\d+\.\s+/);
      if (listType === null) {
        listType = isOrdered ? 'ordered' : 'unordered';
      } else if ((listType === 'ordered') !== !!isOrdered) {
        // Different list type, flush current list
        flushList();
        listType = isOrdered ? 'ordered' : 'unordered';
      }
      currentList.push(trimmed);
      continue;
    }

    // Empty line - flush current blocks
    if (trimmed === '') {
      flushParagraph();
      flushList();
      flushTable();
      continue;
    }

    // Regular line - add to paragraph
    flushList();
    flushTable();
    currentParagraph.push(trimmed);
  }

  // Flush remaining
  flushParagraph();
  flushList();
  flushTable();

  return (
    <div className="ai-response space-y-4">
      {blocks.map((block, idx) => {
        if (block.type === 'heading') {
          const level = Math.min(block.level || 1, 6);
          const HeadingTag = `h${Math.min(level + 2, 6)}` as keyof JSX.IntrinsicElements;
          const sizeClass =
            level === 1
              ? 'text-2xl'
              : level === 2
                ? 'text-xl'
                : level === 3
                  ? 'text-lg'
                  : level === 4
                    ? 'text-base'
                    : 'text-sm';
          return (
            <HeadingTag
              key={idx}
              className={`font-bold text-gray-900 mt-6 mb-3 ${sizeClass}`}
            >
              {formatInlineMarkdown(block.content)}
            </HeadingTag>
          );
        }

        if (block.type === 'list') {
          const items = block.content.split(/\n/).filter(item => item.trim());
          const ListTag = block.isOrdered ? 'ol' : 'ul';
          return (
            <ListTag
              key={idx}
              className={`space-y-2 ml-4 ${
                block.isOrdered ? 'list-decimal' : 'list-disc'
              }`}
            >
              {items.map((item, itemIdx) => {
                const cleaned = item.replace(/^[-*•]\s+/, '').replace(/^\d+\.\s+/, '');
                return (
                  <li key={itemIdx} className="text-gray-700 leading-relaxed pl-2">
                    {formatInlineMarkdown(cleaned)}
                  </li>
                );
              })}
            </ListTag>
          );
        }

        if (block.type === 'table' && block.tableData) {
          const rows = block.tableData;
          if (rows.length === 0) return null;
          
          // First row is typically header, but handle case where all rows are data
          const hasHeader = rows.length > 1;
          const headerRow = hasHeader ? rows[0] : null;
          const dataRows = hasHeader ? rows.slice(1) : rows;
          
          // Ensure all rows have the same number of columns
          const maxCols = Math.max(...rows.map(r => r.length));
          const normalizeRow = (row: string[]) => {
            const normalized = [...row];
            while (normalized.length < maxCols) {
              normalized.push('');
            }
            return normalized;
          };
          
          return (
            <div key={idx} className="overflow-x-auto my-4 -mx-2">
              <div className="inline-block min-w-full align-middle">
                <table className="min-w-full border-collapse border border-gray-300 rounded-lg overflow-hidden shadow-sm">
                  {hasHeader && headerRow && (
                    <thead>
                      <tr className="bg-gradient-to-r from-[#4FC3F7] to-[#A5D6A7]">
                        {normalizeRow(headerRow).map((cell, cellIdx) => (
                          <th
                            key={cellIdx}
                            className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-white"
                          >
                            {formatInlineMarkdown(cell)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  <tbody>
                    {dataRows.map((row, rowIdx) => (
                      <tr
                        key={rowIdx}
                        className={rowIdx % 2 === 0 ? 'bg-white hover:bg-gray-50' : 'bg-gray-50 hover:bg-gray-100'}
                      >
                        {normalizeRow(row).map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className="border border-gray-300 px-4 py-2 text-sm text-gray-700"
                          >
                            {formatInlineMarkdown(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }

        // Regular paragraph or horizontal rule
        if (block.content === '---') {
          return <hr key={idx} className="my-8 border-gray-200" />;
        }

        return (
          <p key={idx} className="text-gray-700 leading-relaxed">
            {formatInlineMarkdown(block.content)}
          </p>
        );
      })}
    </div>
  );
}

/**
 * Formats inline markdown (bold, italic, code) within text
 */
function formatInlineMarkdown(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let currentIndex = 0;
  
  // Pattern for **bold**, *italic*, `code`
  const patterns = [
    { regex: /\*\*([^*]+)\*\*/g, type: 'bold' },
    { regex: /\*([^*]+)\*/g, type: 'italic' },
    { regex: /`([^`]+)`/g, type: 'code' },
  ];

  const matches: Array<{ start: number; end: number; type: string; content: string }> = [];

  patterns.forEach(({ regex, type }) => {
    let match;
    regex.lastIndex = 0;
    while ((match = regex.exec(text)) !== null) {
      matches.push({
        start: match.index,
        end: match.index + match[0].length,
        type,
        content: match[1],
      });
    }
  });

  // Sort matches by position
  matches.sort((a, b) => a.start - b.start);

  // Remove overlapping matches (prefer bold over italic)
  const filteredMatches: typeof matches = [];
  for (let i = 0; i < matches.length; i++) {
    const current = matches[i];
    const overlaps = filteredMatches.some(
      (m) => !(current.end <= m.start || current.start >= m.end)
    );
    if (!overlaps) {
      filteredMatches.push(current);
    }
  }

  // Build React elements
  filteredMatches.forEach((match, idx) => {
    // Add text before match
    if (match.start > currentIndex) {
      let segment = text.substring(currentIndex, match.start);
      // Basic LaTeX cleanup for remaining text
      segment = segment.replace(/\$([^$]+)\$/g, '$1');
      segment = segment.replace(/\\bar\{x\}/g, 'average');
      segment = segment.replace(/\\pm/g, '±');
      parts.push(segment);
    }

    // Add formatted match
    let content = match.content;
    // Basic LaTeX cleanup for content inside formatting
    content = content.replace(/\\bar\{x\}/g, 'average');
    content = content.replace(/\\pm/g, '±');

    if (match.type === 'bold') {
      parts.push(<strong key={`bold-${idx}`} className="font-semibold text-gray-900">{content}</strong>);
    } else if (match.type === 'italic') {
      parts.push(<em key={`italic-${idx}`} className="italic">{content}</em>);
    } else if (match.type === 'code') {
      parts.push(<code key={`code-${idx}`} className="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-mono text-gray-800">{content}</code>);
    }

    currentIndex = match.end;
  });

  // Add remaining text
  if (currentIndex < text.length) {
    let segment = text.substring(currentIndex);
    // Basic LaTeX cleanup
    segment = segment.replace(/\$([^$]+)\$/g, '$1');
    segment = segment.replace(/\\bar\{x\}/g, 'average');
    segment = segment.replace(/\\pm/g, '±');
    parts.push(segment);
  }

  return parts.length > 0 ? <>{parts}</> : text;
}

