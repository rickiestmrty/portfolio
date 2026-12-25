<script setup>
defineProps({ metrics: { type: Object, required: true } })
</script>

<template>
  <div class="preview">
    <dl>
      <div v-for="m in metrics.items" :key="m.label">
        <dt>{{ m.label }}</dt>
        <dd>{{ m.value }}</dd>
      </div>
    </dl>
    <p>In production, {{ metrics.asOf }}</p>
  </div>
</template>

<style scoped>
.preview {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
dl {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 36px;
}
dl div {
  display: flex;
  flex-direction: column-reverse;
}
dt {
  font-size: 14px;
  color: var(--text-muted);
}
dd {
  margin: 0;
  font-size: 48px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--brand-go-overbooked);
}
p {
  margin: 0;
  font-size: 13px;
  color: var(--text-subtle);
}
@media (max-width: 768px) {
  dl {
    gap: 8px 24px;
  }
  dd {
    font-size: 38px;
  }
}
</style>
