<script setup>
import { capabilities } from '@/data/dashboard'
</script>

<template>
  <section aria-labelledby="capabilities-title">
    <h2 id="capabilities-title">What I bring.</h2>
    <div class="groups">
      <div v-for="g in capabilities" :key="g.verb" class="group">
        <h3>{{ g.verb }}</h3>
        <ul>
          <li v-for="s in g.skills" :key="s.name">
            <strong>{{ s.name }}</strong>
            <span>{{ s.note }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
h2 {
  margin: 0 0 40px;
  font-size: 44px;
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.035em;
}
.groups {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 40px 32px;
}
.group {
  border-top: 2px solid var(--accent);
  padding-top: 16px;
}
h3 {
  margin: 0 0 20px;
  font-size: 26px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.025em;
  color: var(--accent);
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
li {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 15px;
  line-height: 1.45;
}
strong {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.35;
}
span {
  color: var(--text-muted);
  text-wrap: pretty;
}
@container landing (max-width: 900px) {
  .groups {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@container landing (max-width: 720px) {
  h2 {
    margin-bottom: 28px;
    font-size: 34px;
  }
}
@container landing (max-width: 520px) {
  .groups {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  h3 {
    margin-bottom: 14px;
  }
}
</style>
