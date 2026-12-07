<script setup>
import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import PageSectionHeader from '@/components/shared/PageSectionHeader.vue';
</script>

<template>
  <section class="not-found-page container-centered">
    <div class="not-found-page__layout">
      <PageSectionHeader
        badge="Not Found"
        :icon="faTriangleExclamation"
        heading-tag="h1"
        visible-title="404"
        title="404 | Page Not Found and Invalid Route"
        subtitle="The page you tried to open does not exist or the URL is incorrect."
      />

      <div class="not-found-page__actions">
        <router-link class="app-btn app-btn--primary" to="/">
          Go to Home
        </router-link>
        <router-link class="app-btn app-btn--ghost" to="/portfolio">
          Open Portfolio
        </router-link>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss" src="./not-found-page.scss"></style>
