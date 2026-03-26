<script setup lang="ts">
import { ref, computed, onScopeDispose } from 'vue'
import { Temporal } from 'temporal-polyfill-lite'
import { useDigit } from './composables/useDigit'

const DIGIT_LIST = [' ', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const
const BASE_SPEED = 800
const now = ref(Temporal.Now.plainDateTimeISO())
const timerId = window.setInterval(() => {
  now.value = Temporal.Now.plainDateTimeISO()
}, 1000)

onScopeDispose(() => clearInterval(timerId))

const digit = useDigit(DIGIT_LIST, BASE_SPEED)
const year = computed(() => String(now.value.year).padStart(4, '0'))
const month = computed(() => String(now.value.month).padStart(2, '0'))
const day = computed(() => String(now.value.day).padStart(2, '0'))
const hour = computed(() => String(now.value.hour).padStart(2, '0'))
const minute = computed(() => String(now.value.minute).padStart(2, '0'))

const y1 = digit(year, 0)
const y2 = digit(year, 1)
const y3 = digit(year, 2)
const y4 = digit(year, 3)
const mo1 = digit(month, 0)
const mo2 = digit(month, 1)
const d1 = digit(day, 0)
const d2 = digit(day, 1)
const h1 = digit(hour, 0)
const h2 = digit(hour, 1)
const mi1 = digit(minute, 0)
const mi2 = digit(minute, 1)

const displayText = computed(
  () =>
    `${y1.value}${y2.value}${y3.value}${y4.value}-${mo1.value}${mo2.value}-${d1.value}${d2.value} ${h1.value}${h2.value}:${mi1.value}${mi2.value}`,
)
</script>

<template>
  <main class="clock-wrap">
    <time class="clock-text">{{ displayText }}</time>
  </main>
</template>

<style scoped>
:global(html),
:global(body),
:global(#app) {
  width: 100%;
  height: 100%;
  margin: 0;
  background: #000;
}

.clock-wrap {
  display: grid;
  width: 100%;
  height: 100%;
  place-items: center;
  background: #000;
}

.clock-text {
  color: #ff2020;
  font-family: 'SF Mono', 'Menlo', 'Consolas', monospace;
  font-size: clamp(2rem, 10vw, 8rem);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-shadow:
    0 0 4px #ff3d3d,
    0 0 10px #ff1f1f,
    0 0 22px #ff1616,
    0 0 40px #b30000;
  user-select: none;
  white-space: pre;
}
</style>
