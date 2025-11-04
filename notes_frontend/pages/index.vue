<template>
  <div>
    <div class="row" style="margin-bottom: 12px;">
      <h1 style="margin:0;">All Notes</h1>
      <div class="spacer" />
      <NuxtLink class="btn" to="/notes/new">New Note</NuxtLink>
    </div>

    <div class="card" style="padding: 12px; margin-bottom: 12px;">
      <input
        class="input"
        type="search"
        placeholder="Search notes..."
        v-model="q"
      />
    </div>

    <Transition name="fade">
      <template v-if="loading">
        <div class="card" style="padding: 16px;">Loading...</div>
      </template>
      <template v-else>
        <div class="grid">
          <NoteCard v-for="n in visible" :key="n.id" :note="n" />
          <div v-if="!visible.length" class="card empty">
            <p>No notes found. Try creating one.</p>
            <NuxtLink class="btn" to="/notes/new">Create Note</NuxtLink>
          </div>
        </div>
      </template>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { useNotes } from '~/composables/useNotes';
import NoteCard from '~/components/NoteCard.vue';

const { notes, init, loading, filtered } = useNotes();
const q = ref('');

onMounted(() => { init(); });
const visible = computed(() => filtered(q.value));
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
.empty {
  padding: 20px;
  display: grid; place-items: center;
  text-align: center;
  gap: 10px;
}

@media (min-width: 680px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1040px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}
</style>
