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

<style scoped>
.app-icon {
  display: inline-block;
  flex: 0 0 auto;
  vertical-align: -0.125em;
}

.app-icon--brand {
  background-color: currentColor;
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
}
</style>
