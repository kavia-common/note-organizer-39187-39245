<template>
  <div class="layout">
    <aside class="sidebar card">
      <AppHeader class="hide-desktop" />
      <SidebarNav />
      <div class="sidebar-footer">
        <span class="badge">Ocean Professional</span>
      </div>
    </aside>
    <main class="main">
      <AppHeader class="hide-mobile" />
      <div class="content">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '~/components/AppHeader.vue';
import SidebarNav from '~/components/SidebarNav.vue';
</script>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  min-height: 100vh;
  gap: 20px;
  padding: 20px;
  background: linear-gradient(180deg, rgba(59,130,246,0.06), rgba(243,244,246,0.6));
}
.sidebar {
  position: sticky;
  top: 20px;
  height: calc(100vh - 40px);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sidebar-footer {
  margin-top: auto;
}
.main {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.content {
  padding: 16px;
  background: var(--color-surface);
  border: 1px solid #e5e7eb;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  min-height: calc(100vh - 140px);
}

.hide-mobile { display: none; }
.hide-desktop { display: block; }

@media (min-width: 860px) {
  .hide-mobile { display: block; }
  .hide-desktop { display: none; }
}
@media (max-width: 859px) {
  .layout {
    grid-template-columns: 1fr;
    padding: 12px;
  }
  .sidebar {
    position: relative;
    height: auto;
  }
  .content {
    min-height: auto;
  }
}
</style>
