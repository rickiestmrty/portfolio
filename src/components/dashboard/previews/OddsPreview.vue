<script setup>
import { computed, ref } from 'vue'
import { bookies, runners } from '@/data/evstream'
import { fmtOdds } from '@/components/evstream/odds'

// Each press loads the next set of prices, and the highlight follows the best one.
// Hard-coded so the demo looks the same on every visit.
const ROUNDS = [
  [2.6, 2.75, 2.55, 2.7],
  [2.65, 2.7, 2.9, 2.6],
  [2.8, 2.65, 2.75, 2.7],
  [2.7, 2.6, 2.65, 3.0],
]
const round = ref(0)
const prices = computed(() => ROUNDS[round.value])
const best = computed(() => prices.value.indexOf(Math.max(...prices.value)))
const update = () => (round.value = (round.value + 1) % ROUNDS.length)
</script>

<template>
  <div class="preview">
    <div class="row">
      <span class="runner">{{ runners[0].name }}</span>
      <button type="button" @click="update">Update prices</button>
    </div>
    <ul>
      <li v-for="(b, i) in bookies" :key="b.id" :class="{ best: i === best }">
        <span>{{ b.name }}</span>
        <strong>{{ fmtOdds(prices[i]) }}</strong>
      </li>
    </ul>
    <p class="sr-only" role="status">Best price: {{ bookies[best].name }}, {{ fmtOdds(prices[best]) }}</p>
  </div>
</template>

<style scoped>
.preview {
  position: relative;
  color: var(--ev-text);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.runner {
  font-size: 14px;
  font-weight: 600;
}
button {
  height: 36px;
  padding: 0 12px;
  border: 1px solid var(--ev-border-strong);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--ev-text);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s;
}
button:hover {
  background: var(--ev-hover);
}
button:focus-visible {
  outline-color: var(--ev-text);
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}
li {
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  background: var(--ev-hover);
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  color: var(--ev-text-muted);
  transition: background 0.25s, color 0.25s;
}
li strong {
  font-size: 18px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--ev-text);
}
li.best {
  background: var(--term-ok);
  color: var(--ev-bg);
}
li.best strong {
  color: var(--ev-bg);
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
}
@media (max-width: 768px) {
  button {
    height: 44px;
  }
}
</style>
