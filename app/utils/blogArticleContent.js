const decodeHtmlEntities = (value) =>
  String(value || '')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, code) => {
      const point = Number(code);
      return point <= 0x10ffff ? String.fromCodePoint(point) : '';
    })
    .replace(/&#x([\da-f]+);/gi, (_, code) => {
      const point = parseInt(code, 16);
      return point <= 0x10ffff ? String.fromCodePoint(point) : '';
    });

const decodeHeadingText = (value) =>
  decodeHtmlEntities(String(value || '').replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();

const escapeAttribute = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const decodeCodeText = (value) =>
  decodeHtmlEntities(
    String(value || '')
      .replace(/<br\s*\/?\s*>/gi, '\n')
      .replace(/<[^>]*>/g, '')
  );

const escapeCodeText = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const highlightCodeSample = (value) => {
  const tokenPattern =
    /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:async|await|const|let|var|return|new|class|function|throw|try|catch|if|else|for|while|import|from|export|default|extends|typeof|instanceof|Promise|true|false|null|undefined)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*(?=\s*\()|===|!==|=>|==|!=|<=|>=|&&|\|\||[=+*\/%<>!?:&|]/g;
  let cursor = 0;
  let highlighted = '';

  for (const match of value.matchAll(tokenPattern)) {
    const [token] = match;
    const start = match.index || 0;
    highlighted += escapeCodeText(value.slice(cursor, start));

    let tokenClass = 'operator';
    if (/^(?:\/\/|\/\*)/.test(token)) tokenClass = 'comment';
    else if (/^["'`]/.test(token)) tokenClass = 'string';
    else if (
      /^(?:async|await|const|let|var|return|new|class|function|throw|try|catch|if|else|for|while|import|from|export|default|extends|typeof|instanceof|Promise|true|false|null|undefined)$/.test(
        token
      )
    ) {
      tokenClass = 'keyword';
    } else if (/^\d/.test(token)) tokenClass = 'number';
    else if (/^[A-Za-z_$]/.test(token)) tokenClass = 'function';

    highlighted += `<span class="blog-code-token--${tokenClass}">${escapeCodeText(token)}</span>`;
    cursor = start + token.length;
  }

  return highlighted + escapeCodeText(value.slice(cursor));
};

const createHeadingId = (title, existingId, index) =>
  existingId ||
  title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') ||
  `section-${index}`;

const addUniqueId = (baseId, usedIds) => {
  let id = baseId;
  let duplicate = 2;

  while (usedIds.has(id)) {
    id = `${baseId}-${duplicate}`;
    duplicate += 1;
  }

  usedIds.add(id);
  return id;
};

const addHeadingIds = (html) => {
  const usedIds = new Set();
  const sections = [];
  let headingIndex = 0;

  const contentHtml = html.replace(
    /<h2\b([^>]*)>([\s\S]*?)<\/h2\s*>/gi,
    (heading, attributes, innerHtml) => {
      headingIndex += 1;
      const title = decodeHeadingText(innerHtml);
      const existingId = attributes.match(/\bid\s*=\s*(["'])(.*?)\1/i)?.[2];
      const id = addUniqueId(
        createHeadingId(title, existingId, headingIndex),
        usedIds
      );

      if (title) sections.push({ id, title });

      const cleanAttributes = attributes.replace(
        /\s+id\s*=\s*(["']).*?\1/i,
        ''
      );
      return `<h2${cleanAttributes} id="${escapeAttribute(id)}">${innerHtml}</h2>`;
    }
  );

  return { contentHtml, sections };
};

const isTerminalContent = (code) => {
  const lines = code
    .replace(/\r/g, '')
    .trim()
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const commandLine =
    /^(?:[$>]\s*)?(?:vp|npm|npx|pnpm|yarn|bun|git|cd|node|curl|shopify|wrangler|vite|vitest|eslint|prettier)\b/i;

  return {
    isTerminal:
      lines.length > 0 && lines.every((line) => commandLine.test(line)),
    firstLine: lines[0] || '',
  };
};

const addCodePresentation = (html) =>
  html.replace(
    /<pre\b([^>]*)>([\s\S]*?)<\/pre\s*>/gi,
    (pre, attributes, innerHtml) => {
      const codeMatch = innerHtml.match(
        /(<code\b[^>]*>)([\s\S]*?)(<\/code\s*>)/i
      );
      if (!codeMatch) return pre;

      const [, openingTag, codeMarkup, closingTag] = codeMatch;
      const { isTerminal, firstLine } = isTerminalContent(
        decodeCodeText(codeMarkup)
      );
      const highlightedCode = isTerminal
        ? codeMarkup
        : highlightCodeSample(decodeCodeText(codeMarkup));
      const contentWithCode = innerHtml.replace(
        codeMatch[0],
        `${openingTag}${highlightedCode}${closingTag}`
      );
      if (!isTerminal) return `<pre${attributes}>${contentWithCode}</pre>`;

      const terminalClasses = /^[$>]\s*/.test(firstLine)
        ? 'blog-terminal blog-terminal--prompted'
        : 'blog-terminal';
      const classAttribute = attributes.match(/\sclass\s*=\s*(["'])(.*?)\1/i);
      const terminalAttributes = classAttribute
        ? attributes.replace(classAttribute[0], (attribute, quote, classes) =>
            classes.split(/\s+/).includes('blog-terminal')
              ? attribute
              : ` class=${quote}${classes} ${terminalClasses}${quote}`
          )
        : `${attributes} class="${terminalClasses}"`;

      return `<pre${terminalAttributes}>${contentWithCode}</pre>`;
    }
  );

export function processBlogArticleContent(value) {
  const html = String(value || '');
  const { contentHtml: headedHtml, sections } = addHeadingIds(html);

  return {
    contentHtml: addCodePresentation(headedHtml),
    sections,
  };
}
