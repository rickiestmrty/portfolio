<template>
  <div class="page">
    <h1>Page not found</h1>
    <p>This page does not exist. The link may be old or mistyped.</p>
    <RouterLink to="/dashboard" class="btn" data-cta="dashboard" data-place="not-found">Go to the dashboard</RouterLink>
  </div>
</template>

<style scoped>
.page {
  max-width: var(--content-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
h1 {
  margin: 0;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.02em;
}
p {
  margin: 0;
  font-size: 15px;
  color: var(--text-muted);
}
.btn {
  margin-top: 8px;
  padding: 10px 16px;
  border-radius: var(--radius-sm);
  background: var(--accent);
  color: var(--on-brand);
  font-size: 14px;
  font-weight: 500;
}
.btn:hover {
  background: var(--accent-deep);
}
</style>
