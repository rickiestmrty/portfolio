<script setup>
import { computed, ref } from 'vue'
import { orders, statuses } from '@/data/myConsumables'

// One special order from the full demo, moved along with one button.
const steps = Object.keys(statuses)
const order = orders[0]
const step = ref(0)
const current = computed(() => statuses[steps[step.value]])
const last = computed(() => step.value === steps.length - 1)
const next = () => (step.value = last.value ? 0 : step.value + 1)
</script>

<template>
  <div class="preview">
    <div class="row">
      <div class="order">
        <strong>{{ order.items[0].name }}</strong>
        <span role="status">{{ current.label }}</span>
      </div>
      <button type="button" @click="next">{{ last ? 'Start again' : current.action }}</button>
    </div>
    <div class="track" aria-hidden="true">
      <span v-for="(s, i) in steps" :key="s" :class="{ done: i <= step }"></span>
    </div>
  </div>
</template>

<style scoped>
.preview {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.order {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
  color: var(--text-muted);
}
.order strong {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
}
button {
  height: 36px;
  min-width: 118px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--brand-myconsumables);
  color: var(--on-brand);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: opacity 0.15s;
}
button:hover {
  opacity: 0.88;
}
.track {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
}
.track span {
  position: relative;
  height: 6px;
  border-radius: 999px;
  background: var(--border);
  overflow: hidden;
}
.track span::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--brand-myconsumables);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}
.track span.done::after {
  transform: none;
}
@media (max-width: 768px) {
  button {
    height: 44px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .track span::after {
    transition: none;
  }
}
</style>
