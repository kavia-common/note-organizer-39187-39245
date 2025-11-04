<template>
  <header class="app-header card ocean-gradient">
    <div class="left row">
      <NuxtLink class="brand" to="/">
        <span class="logo">✦</span>
        <span class="title">Notes</span>
      </NuxtLink>
      <div class="spacer" />
      <div class="search">
        <input
          class="input"
          type="search"
          placeholder="Search notes..."
          v-model="q"
          @input="onSearch"
        />
      </div>
    </div>
    <div class="right row">
      <button class="btn" @click="createNew">
        <span>New Note</span>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
const router = useRouter();
const q = ref('');
const emit = defineEmits<{ (e: 'search', value: string): void }>();

function onSearch() {
  emit('search', q.value);
}

function createNew() {
  router.push('/notes/new');
}
</script>

<style scoped>
.app-header {
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-radius: var(--radius-lg);
  border: 1px solid #e5e7eb;
  box-shadow: var(--shadow-sm);
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  color: var(--color-text);
  text-decoration: none;
}
.logo {
  width: 28px; height: 28px;
  display: grid; place-items: center;
  background: rgba(37,99,235,0.12);
  color: var(--color-primary);
  border-radius: 8px;
  border: 1px solid rgba(37,99,235,0.2);
}
.title { letter-spacing: .3px; }
.left { flex: 1; }
.search { width: 100%; max-width: 360px; }
.right { }
</style>
