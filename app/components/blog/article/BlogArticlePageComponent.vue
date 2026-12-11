<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import DecorativeAccent from '@/components/shared/DecorativeAccent.vue';
import { processBlogArticleContent } from '@/utils/blogArticleContent.js';
import BlogArticleContents from './BlogArticleContents.vue';

const props = defineProps({
  article: { type: Object, required: true },
  returnContext: { type: Object, default: () => ({}) },
});

const blogReturnPage = computed(() =>
  Number.isInteger(props.returnContext?.page) && props.returnContext.page > 1
    ? props.returnContext.page
    : 1
);
const blogReturnLink = computed(() => {
  const query = {};
  const topic = String(props.returnContext?.topic || '').trim();
  const search = String(props.returnContext?.search || '').trim();
  const sort = String(props.returnContext?.sort || '').trim();

  if (blogReturnPage.value > 1) query.page = String(blogReturnPage.value);
  if (topic) query.topic = topic;
  if (search) query.q = search;
  if (sort && sort !== 'date') query.sort = sort;

  return { path: '/blog', query };
});
const articleReadingContent = computed(() =>
  processBlogArticleContent(
    props.article?.contentHtml || props.article?.content || ''
  )
);
const articleSections = computed(() => articleReadingContent.value.sections);
const activeSectionId = ref('');
let sectionObserver;

const observeArticleSections = () => {
  sectionObserver?.disconnect();
  sectionObserver = undefined;

  if (!import.meta.client || !articleSections.value.length) return;

  const headings = articleSections.value
    .map(({ id }) => document.getElementById(id))
    .filter(Boolean);

  if (!headings.length) return;
  let requestedSection = window.location.hash.slice(1);
  try {
    requestedSection = decodeURIComponent(requestedSection);
  } catch {
    // An invalid fragment should not prevent the article from rendering.
  }
  activeSectionId.value = headings.some(({ id }) => id === requestedSection)
    ? requestedSection
    : headings[0].id;

  if (!('IntersectionObserver' in window)) return;

  sectionObserver = new IntersectionObserver(
    () => {
      const threshold = window.innerHeight * 0.3;
      const current = headings
        .map((heading) => ({
          heading,
          top: heading.getBoundingClientRect().top,
        }))
        .filter(({ top }) => top <= threshold)
        .at(-1);

      activeSectionId.value = (current?.heading || headings[0]).id;
    },
    { rootMargin: '-6% 0px -74% 0px', threshold: 0 }
  );

  headings.forEach((heading) => sectionObserver.observe(heading));
};

onMounted(observeArticleSections);

watch(
  () => articleReadingContent.value.contentHtml,
  async () => {
    await nextTick();
    observeArticleSections();
  }
);

onBeforeUnmount(() => sectionObserver?.disconnect());

const articleDateLabel = computed(() => {
  const date = new Date(props.article?.date || '');
  if (Number.isNaN(date.getTime())) return props.article?.date || '';

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
});
</script>

<template>
  <article class="blog-page blog-article-page container-centered">
    <DecorativeAccent kind="arc" />
    <nav class="blog-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><router-link to="/" aria-label="Home">~</router-link></li>
        <li>
          <router-link :to="blogReturnLink">
            {{ blogReturnPage > 1 ? `blog / page ${blogReturnPage}` : 'blog' }}
          </router-link>
        </li>
        <li>
          <span aria-current="page">{{ article.title }}</span>
        </li>
      </ol>
    </nav>
    <div class="blog-layout">
      <header class="blog-surface blog-article__header">
        <p class="blog-kicker">{{ article.category }}</p>
        <h1>{{ article.title }}</h1>
        <div class="blog-article__meta">
          <span v-if="article.author">By {{ article.author }}</span>
          <time :datetime="article.date">{{ articleDateLabel }}</time>
        </div>
      </header>
      <figure v-if="article.image" class="blog-article__media">
        <img
          :src="article.image"
          :alt="article.imageAlt || article.title"
          width="1200"
          height="630"
        />
      </figure>
      <div v-if="articleSections.length" class="blog-reading-layout">
        <BlogArticleContents
          :sections="articleSections"
          :active-section-id="activeSectionId"
        />
        <div
          class="blog-surface blog-article__content blog-prose"
          v-html="articleReadingContent.contentHtml"
        ></div>
      </div>
      <div
        v-else
        class="blog-surface blog-article__content blog-prose"
        v-html="articleReadingContent.contentHtml"
      ></div>
    </div>
  </article>
</template>

<style src="./style.scss" lang="scss" scoped></style>
