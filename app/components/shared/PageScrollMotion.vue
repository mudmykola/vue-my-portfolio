<script setup>
import { nextTick, onMounted, onUnmounted, watch } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
let progressTrack;
let progressFrame = 0;
let sceneRefreshFrame = 0;
let sceneObserver;
let contentObserver;
let sceneMutationObserver;
let motionPreference;

const clearSceneStates = () => {
  document
    .querySelectorAll('[data-scroll-scene][data-scroll-motion-state]')
    .forEach((scene) => scene.removeAttribute('data-scroll-motion-state'));
};

const updateProgress = () => {
  progressFrame = 0;
  if (!progressTrack) return;

  const scrollRange =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollRange > 0 ? window.scrollY / scrollRange : 0;
  progressTrack.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
};

const scheduleProgressUpdate = () => {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(updateProgress);
};

const scheduleSceneRefresh = () => {
  if (sceneRefreshFrame) return;

  sceneRefreshFrame = window.requestAnimationFrame(() => {
    sceneRefreshFrame = 0;
    refreshScenes();
  });
};

const refreshScenes = async () => {
  await nextTick();
  sceneObserver?.disconnect();
  clearSceneStates();

  const scenes = [...document.querySelectorAll('[data-scroll-scene]')];
  const canReveal =
    !motionPreference?.matches && 'IntersectionObserver' in window;

  if (!canReveal || scenes.length === 0) {
    delete document.documentElement.dataset.scrollMotionReady;
    return;
  }

  document.documentElement.dataset.scrollMotionReady = 'true';
  try {
    sceneObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            entry.target.dataset.scrollMotionState = 'pending';
            return;
          }

          entry.target.dataset.scrollMotionState = 'visible';
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
  } catch {
    delete document.documentElement.dataset.scrollMotionReady;
    return;
  }

  scenes.forEach((scene) => sceneObserver.observe(scene));
};

const handleMotionPreference = () => {
  if (motionPreference?.matches) {
    sceneObserver?.disconnect();
    clearSceneStates();
    delete document.documentElement.dataset.scrollMotionReady;
    return;
  }

  refreshScenes();
};

watch(() => route.fullPath, scheduleSceneRefresh);

onMounted(() => {
  progressTrack = document.querySelector('.page-scroll-progress__fill');
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  window.addEventListener('scroll', scheduleProgressUpdate, { passive: true });
  window.addEventListener('resize', scheduleProgressUpdate, { passive: true });
  motionPreference.addEventListener?.('change', handleMotionPreference);

  const content = document.querySelector('.app-content');
  if ('MutationObserver' in window && content) {
    sceneMutationObserver = new window.MutationObserver(scheduleSceneRefresh);
    sceneMutationObserver.observe(content, { childList: true, subtree: true });
  }

  if ('ResizeObserver' in window && content) {
    contentObserver = new window.ResizeObserver(scheduleProgressUpdate);
    contentObserver.observe(content);
  }

  scheduleProgressUpdate();
  scheduleSceneRefresh();
});

onUnmounted(() => {
  window.removeEventListener('scroll', scheduleProgressUpdate);
  window.removeEventListener('resize', scheduleProgressUpdate);
  motionPreference?.removeEventListener?.('change', handleMotionPreference);
  sceneObserver?.disconnect();
  contentObserver?.disconnect();
  sceneMutationObserver?.disconnect();

  if (progressFrame) window.cancelAnimationFrame(progressFrame);
  if (sceneRefreshFrame) window.cancelAnimationFrame(sceneRefreshFrame);
  delete document.documentElement.dataset.scrollMotionReady;
  clearSceneStates();
});
</script>

<template>
  <div class="page-scroll-progress" aria-hidden="true">
    <span class="page-scroll-progress__fill"></span>
  </div>
</template>

<style lang="scss" src="./page-scroll-motion.scss"></style>
