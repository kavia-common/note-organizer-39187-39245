<template>
  <nav class="nav">
    <NuxtLink class="nav-item" to="/">
      <span class="dot" />
      <span>All Notes</span>
    </NuxtLink>
    <NuxtLink class="nav-item" to="/notes/new">
      <span class="dot amber" />
      <span>Create Note</span>
    </NuxtLink>

    <div class="section">
      <div class="section-title">Quick Filters</div>
      <button class="chip" @click="$emit('filter', 'recent')">Recent</button>
      <button class="chip" @click="$emit('filter', 'starred')">Starred</button>
      <button class="chip" @click="$emit('filter', 'all')">All</button>
    </div>
  </nav>
</template>

<script setup lang="ts">
defineEmits<{ (e: 'filter', key: string): void }>();
</script>

<style scoped>
.nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  color: var(--color-text);
  text-decoration: none;
  border: 1px solid #e5e7eb;
  background: white;
  transition: transform .15s ease, box-shadow .15s ease;
}
.nav-item:hover { transform: translateY(-1px); box-shadow: var(--shadow-sm); }
.nav-item.router-link-exact-active {
  border-color: rgba(37,99,235,0.4);
  box-shadow: 0 0 0 3px rgba(37,99,235,0.08) inset;
}
.dot {
  width: 8px; height: 8px; border-radius: 999px;
  background: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(37,99,235,0.18);
}
.dot.amber {
  background: var(--color-secondary);
  box-shadow: 0 0 0 3px rgba(245,158,11,0.2);
}
.section {
  margin-top: 12px;
  display: flex; flex-wrap: wrap; gap: 8px;
}
.section-title {
  width: 100%;
  font-size: 12px;
  color: var(--color-muted);
  margin-bottom: 4px;
}
.chip {
  border: 1px solid #e5e7eb;
  background: #fff;
  color: var(--color-text);
  border-radius: 999px;
  padding: 6px 10px;
  cursor: pointer;
  transition: all .15s ease;
}
.chip:hover { border-color: rgba(37,99,235,0.4); color: var(--color-primary); }
</style>
