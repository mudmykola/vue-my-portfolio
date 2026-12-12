<script setup>
defineProps({
  icon: { type: [Object, Function], required: true },
  size: { type: [Number, String], default: '1em' },
});
</script>

<template>
  <span
    v-if="icon?.asset"
    class="app-icon app-icon--brand"
    :style="{
      width: typeof size === 'number' ? `${size}px` : size,
      height: typeof size === 'number' ? `${size}px` : size,
      maskImage: `url('${icon.asset}')`,
      WebkitMaskImage: `url('${icon.asset}')`,
    }"
    aria-hidden="true"
  />
  <component
    :is="icon"
    v-else
    class="app-icon"
    :size="size"
    aria-hidden="true"
    focusable="false"
  />
</template>

<style lang="scss" scoped src="./app-icon.scss"></style>
