export const primaryTopic = (post) =>
  (Array.isArray(post?.tags) && post.tags.find((tag) => String(tag).trim())) ||
  post?.category ||
  'Article';

export const topicToneClass = (topic) => {
  const normalized = String(topic || '').toLocaleLowerCase();

  if (/shopify|liquid|e-?commerce|commerce/.test(normalized)) {
    return 'blog-topic-tone--shopify';
  }
  if (/cloudflare/.test(normalized)) return 'blog-topic-tone--platform';
  if (
    /\b(ai|llm|agent|gpt|claude|openai|gemini)\b|artificial intelligence/.test(
      normalized
    )
  ) {
    return 'blog-topic-tone--ai';
  }
  if (
    /\b(vue|nuxt|javascript|typescript|react|angular|svelte|bun|rust|ruby)\b/.test(
      normalized
    )
  ) {
    return 'blog-topic-tone--framework';
  }
  if (/\b(vite|devops|gitlab|extensions?)\b|developer tools/.test(normalized)) {
    return 'blog-topic-tone--tools';
  }
  if (
    /\b(css|html|frontend|front-end|web|performance|seo)\b/.test(normalized)
  ) {
    return 'blog-topic-tone--web';
  }

  return 'blog-topic-tone--default';
};

const featuredTitleTerms = {
  shopify: ['Shopify', 'Liquid', 'e-commerce', 'commerce', 'store'],
  platform: ['Cloudflare', 'Netlify', 'Firebase', 'Workers'],
  ai: [
    'artificial intelligence',
    'AI',
    'LLM',
    'agent',
    'GPT',
    'Claude',
    'OpenAI',
    'Gemini',
  ],
  framework: [
    'JavaScript',
    'TypeScript',
    'Vue',
    'Nuxt',
    'React',
    'Angular',
    'Svelte',
    'Bun',
    'Rust',
    'Ruby',
    'framework',
    'runtime',
  ],
  tools: ['Vite', 'DevOps', 'GitLab', 'extension', 'developer tools'],
  web: [
    'CSS',
    'HTML',
    'frontend',
    'front-end',
    'web',
    'performance',
    'SEO',
    'JavaScript',
    'TypeScript',
    'React',
    'Vue',
    'Nuxt',
    'Angular',
    'Svelte',
  ],
};

export const featuredTitleParts = (post) => {
  const title = String(post?.title || '');
  const tone = topicToneClass(primaryTopic(post)).replace(
    'blog-topic-tone--',
    ''
  );
  const terms = featuredTitleTerms[tone] || [];
  if (!terms.length) return [{ text: title, highlighted: false }];

  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const expression = new RegExp(
    `\\b(${[...terms]
      .sort((a, b) => b.length - a.length)
      .map(escapeRegExp)
      .join('|')})\\b`,
    'gi'
  );
  const parts = [];
  let lastIndex = 0;

  for (const match of title.matchAll(expression)) {
    if (match.index > lastIndex) {
      parts.push({
        text: title.slice(lastIndex, match.index),
        highlighted: false,
      });
    }
    parts.push({ text: match[0], highlighted: true });
    lastIndex = match.index + match[0].length;
  }

  if (!parts.length) return [{ text: title, highlighted: false }];
  if (lastIndex < title.length) {
    parts.push({ text: title.slice(lastIndex), highlighted: false });
  }

  return parts;
};

export const getPlainText = (value) =>
  String(value || '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();

export const getExcerpt = (post, limit = 220) => {
  const text = getPlainText(post?.excerpt || post?.content);
  if (text.length <= limit) return text;

  const shortened = text
    .slice(0, limit)
    .replace(/\s+\S*$/, '')
    .trimEnd();
  return `${shortened}…`;
};

export const readTime = (post) => {
  const words = String(post?.content || post?.excerpt || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 180));
};

export const formatEditorialDate = (date) => {
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return '';

  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
    .format(parsedDate)
    .replaceAll('/', '.');
};

export const getArticleHref = (post, currentPage = 1, returnContext = {}) => {
  const handle =
    post?.handle ||
    String(post?.title || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  const query = {};
  const topic = String(returnContext.topic || '').trim();
  const search = String(returnContext.search || '').trim();
  const sort = String(returnContext.sort || '').trim();

  if (currentPage > 1) query.fromPage = String(currentPage);
  if (topic) query.fromTopic = topic;
  if (search) query.fromSearch = search;
  if (sort && sort !== 'date') query.fromSort = sort;
  return {
    path: `/blog/${handle}`,
    query,
  };
};

export const postNumber = (index, pageOffset = 0) =>
  String(pageOffset + index + 1).padStart(2, '0');
