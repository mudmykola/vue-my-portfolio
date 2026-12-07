<script setup>
import { computed } from 'vue';
import {
  getHeroTechnologyConsoleRoute,
  getHeroTechnologyResponseRoute,
  getHeroTechnologyRoutes,
  getHeroTechnologyTarget,
  heroTechnologyNodes,
} from '@/utils/homeHeroTechnologyNetwork.js';

const props = defineProps({
  activeNodeId: { type: String, required: true },
  flowPhase: { type: String, required: true },
  step: { type: Number, required: true },
});

const routes = getHeroTechnologyRoutes();
const responseTargetId = computed(() => getHeroTechnologyTarget(props.step));
const consoleRoute = computed(() =>
  getHeroTechnologyConsoleRoute(props.activeNodeId)
);
const responseRoute = computed(() =>
  getHeroTechnologyResponseRoute(responseTargetId.value)
);
const communicationRoute = computed(() =>
  props.flowPhase === 'launch'
    ? consoleRoute.value
    : props.flowPhase === 'reply'
      ? responseRoute.value
      : routes[props.step]
);
</script>

<template>
  <div class="architecture-board__network" aria-hidden="true">
    <div class="architecture-board__backdrop">
      <span>LIVE BUILD / 03</span>
    </div>
    <div class="architecture-board__connections">
      <svg viewBox="0 0 1000 700" preserveAspectRatio="none">
        <path
          :d="consoleRoute"
          :class="{ 'is-active': flowPhase === 'launch' }"
        />
        <path
          v-if="flowPhase === 'reply'"
          :d="responseRoute"
          class="is-active"
        />
        <circle cx="500" cy="217" r="6" class="architecture-board__port" />
        <path
          v-for="(route, index) in routes"
          :key="index"
          :d="route"
          :class="{ 'is-active': index === step }"
        />
        <circle
          v-if="['launch', 'sending', 'reply'].includes(flowPhase)"
          :key="`${activeNodeId}-${flowPhase}`"
          class="architecture-board__dot"
          r="5"
        >
          <animateMotion
            dur="1.5s"
            repeatCount="1"
            fill="freeze"
            :path="communicationRoute"
            keyPoints="0;1"
            keyTimes="0;1"
            calcMode="linear"
          />
        </circle>
      </svg>
    </div>
    <div class="architecture-board__nodes">
      <span
        v-for="node in heroTechnologyNodes"
        :key="node.id"
        class="architecture-board__node"
        :class="`architecture-board__node--${node.id}`"
        :style="{
          '--node-x': `${node.x}%`,
          '--node-y': `${node.y}%`,
        }"
        :data-active="activeNodeId === node.id"
        :data-flow-state="activeNodeId === node.id ? flowPhase : 'idle'"
        :aria-label="`${node.label} — ${node.role}`"
      >
        <font-awesome-icon
          v-if="node.icon"
          :icon="node.icon"
          class="architecture-board__icon"
          aria-hidden="true"
        />
        <img
          v-else-if="node.asset"
          :src="node.asset"
          alt=""
          class="architecture-board__icon"
        />
        <span v-else class="architecture-board__monogram">
          {{ node.mark }}
        </span>
      </span>
    </div>
  </div>
</template>
