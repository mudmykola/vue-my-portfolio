import {
  faCloudflare,
  faFigma,
  faGithub,
  faShopify,
  faVuejs,
} from '@fortawesome/free-brands-svg-icons';
import { faCodeBranch } from '@fortawesome/free-solid-svg-icons';

export const heroTechnologyNodes = [
  {
    id: 'figma',
    label: 'Figma',
    role: 'UI source',
    icon: faFigma,
    x: 12,
    y: 12,
    snippet: [
      'const design = await getDesign()',
      'const tokens = design.variables',
      '<Component :tokens="tokens" />',
    ],
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    role: 'contracts',
    mark: 'TS',
    x: 38,
    y: 12,
    snippet: ['type Product = {', '  handle: string', '  price: number', '}'],
  },
  {
    id: 'vue',
    label: 'Vue',
    role: 'components',
    icon: faVuejs,
    x: 12,
    y: 43,
    snippet: [
      'const props = defineProps<Props>()',
      'const price = computed(() => props.product.price)',
      '<ProductCard :product="product" />',
    ],
  },
  {
    id: 'nuxt',
    label: 'Nuxt',
    role: 'SSR / routing',
    asset: '/images/brands/nuxt.svg',
    x: 64,
    y: 12,
    snippet: [
      'const product = await getProduct()',
      'const href = `/products/${product.handle}`',
      '<NuxtLink :to="href" />',
    ],
  },
  {
    id: 'api',
    label: 'REST / GraphQL',
    role: 'data layer',
    icon: faCodeBranch,
    x: 88,
    y: 43,
    snippet: [
      'const query = `query Product {',
      '  product(handle: $handle) { price }',
      '}`',
    ],
  },
  {
    id: 'shopify',
    label: 'Shopify',
    role: 'commerce',
    icon: faShopify,
    x: 88,
    y: 76,
    snippet: [
      'const storefront = createClient({',
      '  domain: shop.myshopify.com,',
      '  token: runtimeConfig.storefront',
      '})',
    ],
  },
  {
    id: 'cloudflare',
    label: 'Cloudflare',
    role: 'edge runtime',
    icon: faCloudflare,
    x: 64,
    y: 89,
    snippet: [
      'export default {',
      '  async fetch(request, env) {',
      '    return handleEdgeRequest(request, env)',
      '  }',
      '}',
    ],
  },
  {
    id: 'pinia',
    label: 'Pinia',
    role: 'state',
    mark: 'P',
    x: 12,
    y: 76,
    snippet: [
      'export const useCart = defineStore("cart", {',
      '  state: () => ({ items: [] })',
      '})',
    ],
  },
  {
    id: 'github',
    label: 'GitHub',
    role: 'source control',
    icon: faGithub,
    x: 36,
    y: 89,
    snippet: [
      'git add app/components',
      'git commit -m "feat: storefront"',
      'git push origin feature/storefront',
    ],
  },
];

export const heroTechnologySequence = [
  'figma',
  'vue',
  'typescript',
  'nuxt',
  'api',
  'shopify',
  'api',
  'nuxt',
  'cloudflare',
  'github',
  'pinia',
  'vue',
];

const nodeCoordinates = (node) => ({ x: node.x * 10, y: node.y * 7 });

const findNode = (nodeId, nodes = heroTechnologyNodes) =>
  nodes.find((node) => node.id === nodeId);

export const getHeroTechnologyTarget = (step) =>
  heroTechnologySequence[(step + 1) % heroTechnologySequence.length];

export const getHeroTechnologyConnectionRoute = (
  sourceId,
  targetId,
  index,
  nodes = heroTechnologyNodes
) => {
  const source = findNode(sourceId, nodes);
  const target = findNode(targetId, nodes);
  if (!source || !target) return '';

  const { x: sx, y: sy } = nodeCoordinates(source);
  const { x: tx, y: ty } = nodeCoordinates(target);
  const baseLane =
    sourceId === 'nuxt' && targetId === 'cloudflare'
      ? 950
      : sourceId === 'nuxt' || targetId === 'nuxt'
        ? 880
        : sx;
  const offset = ((index % 4) + 1) * 12;
  const direction = baseLane >= 500 ? 1 : -1;
  const lane = Math.max(35, Math.min(970, baseLane + direction * offset));
  const startY = sy + (index % 2 ? 7 : -7);
  const endY = ty + (index % 2 ? 7 : -7);

  return `M${sx} ${sy} L${sx + direction * 18} ${startY} H${lane} V${endY} H${tx + direction * 18} L${tx} ${ty}`;
};

export const getHeroTechnologyRoutes = () =>
  heroTechnologySequence.map((sourceId, index) =>
    getHeroTechnologyConnectionRoute(
      sourceId,
      heroTechnologySequence[(index + 1) % heroTechnologySequence.length],
      index
    )
  );

export const getHeroTechnologyConsoleRoute = (nodeId) => {
  const node = findNode(nodeId);
  if (!node) return '';

  const { x, y } = nodeCoordinates(node);
  return `M490 217 V163 H${x - 12} V${y - 12} L${x} ${y}`;
};

export const getHeroTechnologyResponseRoute = (nodeId) => {
  const node = findNode(nodeId);
  if (!node) return '';

  const { x, y } = nodeCoordinates(node);
  return `M${x} ${y} L${x + 12} ${y + 12} H980 V187 H510 V217`;
};
