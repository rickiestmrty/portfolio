<script setup>
import { computed, ref } from 'vue'
import RangeSlider from '@/components/settings/RangeSlider.vue'
import { PAUSE_AT } from '@/data/atCapacity'

// At Capacity in one control: ads stop when the business fills up. Same rule as the full demo.
const CAPACITY = 10
const pauseAt = PAUSE_AT * CAPACITY
const booked = ref(6)
const paused = computed(() => booked.value >= pauseAt)
</script>

<template>
  <div class="preview">
    <div class="row">
      <span class="count"><strong>{{ booked }}</strong> of {{ CAPACITY }} jobs booked today</span>
      <span class="ads" :class="{ paused }" role="status">
        <svg v-if="paused" width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx="1" /><rect x="7" y="1.5" width="3" height="9" rx="1" /></svg>
        <svg v-else width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.8v8.4a.6.6 0 0 0 .9.5l7-4.2a.6.6 0 0 0 0-1l-7-4.2a.6.6 0 0 0-.9.5Z" /></svg>
        {{ paused ? 'Google Ads paused' : 'Google Ads running' }}
      </span>
    </div>
    <RangeSlider
      v-model="booked"
      :min="0"
      :max="CAPACITY"
      label="Jobs booked today"
      track-as="ads-sample"
      :value-text="`${booked} of ${CAPACITY} jobs`"
      :tone="paused ? 'danger' : 'accent'"
      :markers="[{ value: pauseAt, label: 'Ads pause' }]"
    />
  </div>
</template>

<style scoped>
.preview {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
}
.count {
  font-size: 14px;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}
.count strong {
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--text);
}
.ads {
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 13px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: background 0.2s, color 0.2s;
}
.ads.paused {
  background: var(--danger-soft);
  color: var(--danger);
}
</style>
