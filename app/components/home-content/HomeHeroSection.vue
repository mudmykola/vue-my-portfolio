<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { ArrowDown } from '@/utils/icons.js';
import SectionAtmosphere from '@/components/shared/SectionAtmosphere.vue';
import HomeHeroTechnologyNetwork from './HomeHeroTechnologyNetwork.vue';
import {
  getHeroTechnologyTarget,
  heroTechnologyNodes as architectureNodes,
  heroTechnologySequence as architectureSequence,
} from '@/utils/homeHeroTechnologyNetwork.js';

const props = defineProps({
  hero: { type: Object, required: true },
  fullName: { type: String, required: true },
});

const visibleHeroName = computed(() => props.fullName?.trim() || 'Mykola Mud');
const heroKickerItems = computed(() =>
  (props.hero.kicker || '')
    .split('·')
    .map((item) => item.trim())
    .filter(Boolean)
);
const processStages = ['component', 'render', 'storefront'];
const communicationStep = ref(0);
const communicationTarget = computed(() =>
  getHeroTechnologyTarget(communicationStep.value)
);
const activeArchitectureId = ref('nuxt');
const flowPhase = ref('writing');
const activeArchitectureNode = computed(
  () =>
    architectureNodes.find((node) => node.id === activeArchitectureId.value) ||
    architectureNodes[0]
);
const activeCodeLines = computed(() =>
  activeArchitectureNode.value.snippet.map((text, index) => ({
    className:
      index === 0 ? 'code-muted' : index === 1 ? 'code-key' : 'code-tag',
    text,
  }))
);
const codeLength = computed(() =>
  activeCodeLines.value.reduce((total, line) => total + line.text.length + 1, 0)
);
const typedCharacters = ref(999);
const isReducedMotion = ref(false);
const characterMotionState = ref('idle');
let typingTimer;
let motionQuery;
let characterMotionTimer;
let architectureTimer;

const visibleCodeLines = computed(() => {
  let remaining = typedCharacters.value;

  return activeCodeLines.value.map((line) => {
    const visibleLength = isReducedMotion.value
      ? line.text.length
      : Math.max(0, Math.min(line.text.length, remaining));

    remaining -= line.text.length + 1;

    return {
      ...line,
      value: line.text.slice(0, visibleLength),
      visible: visibleLength > 0,
    };
  });
});

const currentStage = computed(() =>
  Math.min(
    processStages.length - 1,
    Math.floor(
      (typedCharacters.value / codeLength.value) * processStages.length
    )
  )
);

const activeCodeLine = computed(() => {
  let remaining = typedCharacters.value;

  for (let index = 0; index < activeCodeLines.value.length; index += 1) {
    if (remaining <= activeCodeLines.value[index].text.length) {
      return index;
    }

    remaining -= activeCodeLines.value[index].text.length + 1;
  }

  return activeCodeLines.value.length - 1;
});

const typingStatus = computed(() =>
  typedCharacters.value >= codeLength.value ? 'ready' : 'writing'
);

function typeCode() {
  if (isReducedMotion.value) {
    typedCharacters.value = codeLength.value;
    return;
  }

  if (typedCharacters.value < codeLength.value) {
    typedCharacters.value += 1;
    typingTimer = window.setTimeout(typeCode, 32);
    return;
  }

  typingTimer = window.setTimeout(() => {
    typedCharacters.value = 0;
    typingTimer = window.setTimeout(typeCode, 220);
  }, 1700);
}

function startTypingPreview() {
  window.clearTimeout(typingTimer);
  typedCharacters.value = codeLength.value;
  typingTimer = window.setTimeout(() => {
    typedCharacters.value = 0;
    typingTimer = window.setTimeout(typeCode, 220);
  }, 1500);
}

function runArchitectureFlow() {
  window.clearTimeout(architectureTimer);

  if (isReducedMotion.value) {
    activeArchitectureId.value = 'nuxt';
    flowPhase.value = 'received';
    return;
  }

  activeArchitectureId.value = architectureSequence[communicationStep.value];
  flowPhase.value = 'writing';
  startTypingPreview();

  architectureTimer = window.setTimeout(
    () => {
      window.clearTimeout(typingTimer);
      typedCharacters.value = codeLength.value;
      flowPhase.value = 'launch';
      architectureTimer = window.setTimeout(() => {
        flowPhase.value = 'sending';
        architectureTimer = window.setTimeout(() => {
          flowPhase.value = 'received';
          activeArchitectureId.value = communicationTarget.value;
          architectureTimer = window.setTimeout(() => {
            flowPhase.value = 'reply';
            architectureTimer = window.setTimeout(() => {
              flowPhase.value = 'complete';
              architectureTimer = window.setTimeout(() => {
                communicationStep.value =
                  (communicationStep.value + 1) % architectureSequence.length;
                runArchitectureFlow();
              }, 900);
            }, 1500);
          }, 650);
        }, 1500);
      }, 1500);
    },
    1500 + codeLength.value * 32 + 220
  );
}

const characterMotionSequence = [
  ['wave', 1200],
  ['open-console', 1100],
  ['typing', 3600],
  ['close-console', 1100],
  ['idle', 2800],
];

function runCharacterMotion(sequence = characterMotionSequence) {
  window.clearTimeout(characterMotionTimer);

  if (isReducedMotion.value) {
    characterMotionState.value = 'idle';
    return;
  }

  const [nextState, duration] = sequence[0];
  characterMotionState.value = nextState;

  characterMotionTimer = window.setTimeout(() => {
    const nextSequence = sequence.slice(1);

    if (nextSequence.length) {
      runCharacterMotion(nextSequence);
      return;
    }

    characterMotionState.value = 'idle';
  }, duration);
}

function updateMotionPreference(event) {
  isReducedMotion.value = event.matches;
  window.clearTimeout(typingTimer);
  window.clearTimeout(characterMotionTimer);
  window.clearTimeout(architectureTimer);

  if (isReducedMotion.value) {
    typedCharacters.value = codeLength.value;
    characterMotionState.value = 'idle';
    return;
  }

  startTypingPreview();
  runCharacterMotion();
  runArchitectureFlow();
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  updateMotionPreference(motionQuery);
  motionQuery.addEventListener?.('change', updateMotionPreference);
});

onBeforeUnmount(() => {
  window.clearTimeout(typingTimer);
  window.clearTimeout(characterMotionTimer);
  window.clearTimeout(architectureTimer);
  motionQuery?.removeEventListener?.('change', updateMotionPreference);
});
</script>

<template>
  <section class="home-hero">
    <SectionAtmosphere class="hero-atmosphere" variant="hero" />
    <div class="hero-shell">
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="hero-kicker">
            <span class="hero-kicker__desktop">
              <span class="hero-kicker__index" aria-hidden="true">01</span>
              <span class="hero-kicker__signal" aria-hidden="true"></span>
              <span
                v-for="(item, index) in heroKickerItems"
                :key="item"
                class="hero-kicker__item"
              >
                {{ item
                }}<span
                  v-if="index < heroKickerItems.length - 1"
                  class="hero-kicker__separator"
                  aria-hidden="true"
                >
                  ·
                </span>
              </span>
            </span>
            <span class="hero-kicker__mobile">
              {{ hero.mobileKicker || 'STOREFRONTS · WEB APPS' }}
            </span>
          </p>
          <h1 class="hero-name">
            <span>{{ hero.headlinePrimary || visibleHeroName }}</span>
            <span class="hero-name__accent">
              {{ hero.headlineAccent || hero.title }}
            </span>
          </h1>
          <p class="hero-description">{{ hero.description }}</p>

          <ul class="hero-proof" aria-label="Selected experience">
            <li
              v-for="point in hero.mobileProofPoints || []"
              :key="point.value"
              class="hero-proof__item"
            >
              <strong class="hero-proof__value">{{ point.value }}</strong>
              <span class="hero-proof__label">{{ point.label }}</span>
            </li>
          </ul>

          <div class="hero-cta">
            <router-link class="app-btn app-btn--primary" to="/portfolio">
              {{ hero.portfolioCtaLabel }}
            </router-link>
            <router-link class="app-btn app-btn--ghost" to="/contact">
              {{ hero.contactCtaLabel }}
            </router-link>
          </div>
        </div>

        <div class="hero-visual">
          <div
            class="hero-console-stage"
            :data-motion-state="characterMotionState"
            :data-architecture-node="activeArchitectureId"
            :data-flow-phase="flowPhase"
            @mouseenter="runCharacterMotion()"
          >
            <div
              class="architecture-board"
              :data-active-node="activeArchitectureId"
              :data-flow-phase="flowPhase"
            >
              <HomeHeroTechnologyNetwork
                :active-node-id="activeArchitectureId"
                :flow-phase="flowPhase"
                :step="communicationStep"
              />
              <div class="code-window" aria-hidden="true">
                <div class="code-window__bar" aria-hidden="true">
                  <span></span><span></span><span></span>
                  <small>{{ activeArchitectureNode.label }} / live.ts</small>
                  <em>LIVE</em>
                </div>
                <div class="code-window__file">
                  <span class="code-window__file-dot"></span>
                  <span>{{ activeArchitectureNode.label }}</span>
                  <span>{{ activeArchitectureNode.role }}</span>
                </div>
                <pre><code><span
              v-for="(line, index) in visibleCodeLines"
              :key="line.text"
              :class="['code-line', line.className]"
            ><span class="code-line__number">{{ String(index + 1).padStart(2, '0') }}</span><span class="code-line__content">{{ line.value }}<i
                v-if="index === activeCodeLine"
                class="code-caret"
              ></i></span></span></code></pre>
                <div class="code-window__command">
                  <span class="code-window__command-prompt">$</span>
                  <span>npm run build:storefront</span>
                  <strong>{{
                    flowPhase === 'sending'
                      ? 'pinging'
                      : flowPhase === 'received'
                        ? 'received'
                        : typingStatus
                  }}</strong>
                </div>
                <div class="code-window__process">
                  <ol>
                    <li
                      v-for="(stage, index) in processStages"
                      :key="stage"
                      :class="[
                        'code-window__stage',
                        { 'is-active': index <= currentStage },
                      ]"
                    >
                      <span class="code-window__stage-dot"></span>
                      <span>{{ stage }}</span>
                    </li>
                  </ol>
                </div>
                <div class="code-window__status">
                  <span>build / storefront</span>
                  <strong>{{
                    flowPhase === 'complete'
                      ? 'response received'
                      : flowPhase === 'launch'
                        ? 'request sent'
                        : flowPhase === 'reply'
                          ? 'receiving response'
                          : typingStatus
                  }}</strong>
                </div>
              </div>
            </div>
          </div>
          <p class="sr-only">
            Decorative code console showing a Vue component for a Nuxt
            storefront.
          </p>
        </div>
      </div>
    </div>
    <a
      class="hero-scroll-cue"
      href="#section-about"
      aria-label="Scroll to the About section"
    >
      <span class="hero-scroll-cue__label">Follow the signal</span>
      <span class="hero-scroll-cue__rails" aria-hidden="true">
        <svg viewBox="0 0 300 48" preserveAspectRatio="none" focusable="false">
          <path d="M0 24H54L70 40H218L234 24H300" />
          <circle cx="54" cy="24" r="2.5" />
          <circle cx="218" cy="40" r="2.5" />
        </svg>
        <svg viewBox="0 0 300 48" preserveAspectRatio="none" focusable="false">
          <path d="M0 24H66L82 40H230L246 24H300" />
          <circle cx="82" cy="40" r="2.5" />
          <circle cx="246" cy="24" r="2.5" />
        </svg>
      </span>
      <span class="hero-scroll-cue__node" aria-hidden="true">
        <AppIcon :icon="ArrowDown" />
      </span>
      <span class="hero-scroll-cue__stem" aria-hidden="true">
        <span class="hero-scroll-cue__signal"></span>
      </span>
    </a>
  </section>
</template>

<style scoped lang="scss" src="./home-hero-section.scss"></style>
