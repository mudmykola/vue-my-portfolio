<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

const props = defineProps({
  text: { type: String, default: '' },
  lines: { type: Number, default: 2 },
  moreLabel: { type: String, default: '…more' },
  lessLabel: { type: String, default: 'less' },
});

const el = ref(null);
const expanded = ref(false);
const overflowing = ref(false);

const measure = () => {
  const node = el.value;
  if (!node || expanded.value) return;
  overflowing.value = node.scrollHeight > node.clientHeight + 1;
};

let observer = null;

onMounted(async () => {
  await nextTick();
  measure();
  if (typeof ResizeObserver !== 'undefined' && el.value) {
    observer = new ResizeObserver(() => measure());
    observer.observe(el.value);
  }
});

onBeforeUnmount(() => {
  if (observer) observer.disconnect();
});

watch(
  () => props.text,
  async () => {
    expanded.value = false;
    await nextTick();
    measure();
  }
);

const toggle = () => {
  expanded.value = !expanded.value;
};
</script>

<template>
  <span class="clamp">
    <span
      ref="el"
      class="clamp__text"
      :class="{ 'is-clamped': !expanded }"
      :style="{ '--clamp-lines': lines }"
      >{{ text }}</span
    >
    <button
      v-if="overflowing"
      type="button"
      class="clamp__toggle"
      :aria-expanded="expanded"
      @click.stop="toggle"
    >
      {{ expanded ? lessLabel : moreLabel }}
    </button>
  </span>
</template>

<style scoped lang="scss" src="./clamp-text.scss"></style>
