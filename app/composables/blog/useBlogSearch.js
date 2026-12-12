import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import {
  createBlogSearchIndex,
  createBlogSearchSuggestionGroups,
} from '../../utils/blogSearch.js';

export function useBlogSearch({
  posts,
  categories,
  topicCounts,
  searchQuery,
  loading,
  error,
  onSelectTopic,
  onSelectArticle,
  onSubmitSearch,
  onOpenSearch,
}) {
  const root = ref(null);
  const input = ref(null);
  const isOpen = ref(false);
  const activeIndex = ref(-1);

  const searchIndex = computed(() => createBlogSearchIndex(posts.value));
  const groups = computed(() => {
    if (loading.value || error.value) return [];

    return createBlogSearchSuggestionGroups({
      query: searchQuery.value,
      searchIndex: searchIndex.value,
      categories: categories.value,
      topicCounts: topicCounts.value,
    });
  });
  const suggestions = computed(() =>
    groups.value.flatMap((group) => group.options)
  );
  const activeSuggestionId = computed(
    () => suggestions.value[activeIndex.value]?.optionId
  );

  const close = () => {
    isOpen.value = false;
    activeIndex.value = -1;
  };

  const open = () => {
    onOpenSearch?.();
    isOpen.value = true;
  };

  const select = (option) => {
    if (option.type === 'topic') {
      onSelectTopic(option.value);
      searchQuery.value = '';
      close();
      input.value?.blur();
      return;
    }

    if (option.type === 'article') {
      close();
      onSelectArticle(option.post);
      return;
    }

    onSubmitSearch();
    close();
    input.value?.blur();
  };

  const handleKeydown = (event) => {
    const options = suggestions.value;

    if (event.key === 'ArrowDown' && options.length) {
      event.preventDefault();
      if (!isOpen.value) open();
      activeIndex.value = (activeIndex.value + 1) % options.length;
      return;
    }

    if (event.key === 'ArrowUp' && options.length) {
      event.preventDefault();
      if (!isOpen.value) open();
      activeIndex.value =
        activeIndex.value <= 0 ? options.length - 1 : activeIndex.value - 1;
      return;
    }

    if (event.key === 'Enter') {
      const option =
        options[activeIndex.value] ||
        options.find(({ type }) => type === 'search');
      if (!option) return;
      event.preventDefault();
      select(option);
      return;
    }

    if (event.key === 'Escape' && isOpen.value) {
      event.preventDefault();
      close();
    }
  };

  const handleOutsidePointer = (event) => {
    if (!root.value?.contains(event.target)) close();
  };

  const handleFocusout = (event) => {
    if (root.value?.contains(event.relatedTarget)) return;
    close();
  };

  watch(searchQuery, () => {
    activeIndex.value = -1;
    if (
      typeof document !== 'undefined' &&
      document.activeElement === input.value
    ) {
      isOpen.value = true;
    }
  });
  watch(
    suggestions,
    () => {
      activeIndex.value = -1;
    },
    { flush: 'sync' }
  );

  onMounted(() =>
    document.addEventListener('pointerdown', handleOutsidePointer)
  );
  onBeforeUnmount(() =>
    document.removeEventListener('pointerdown', handleOutsidePointer)
  );

  return {
    root,
    input,
    isOpen,
    activeIndex,
    groups,
    suggestions,
    activeSuggestionId,
    open,
    close,
    select,
    handleKeydown,
    handleFocusout,
  };
}
