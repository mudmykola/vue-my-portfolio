<script setup>
defineProps({
  kind: {
    type: String,
    default: 'arc',
    validator: (value) => ['arc', 'waves'].includes(value),
  },
});
</script>

<template>
  <div
    :class="['decorative-accent', `decorative-accent--${kind}`]"
    aria-hidden="true"
  ></div>
</template>

<style lang="scss" src="./decorative-accent.scss"></style>
