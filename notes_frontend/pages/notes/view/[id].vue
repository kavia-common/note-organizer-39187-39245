<template>
  <div class="card view">
    <div class="row" style="justify-content: space-between;">
      <h1 style="margin:0;">{{ note?.title || 'Untitled' }}</h1>
      <div class="row" style="gap:8px;">
        <NuxtLink v-if="note" class="btn" :to="`/notes/${note.id}`">Edit</NuxtLink>
        <button v-if="note" class="btn ghost" @click="del">Delete</button>
      </div>
    </div>
    <div class="meta">
      <span class="badge">Updated {{ formatDate(note?.updatedAt || note?.createdAt) }}</span>
      <span v-if="note?.starred" class="badge">Starred</span>
    </div>
    <article class="content" v-html="html"></article>
  </div>
</template>

<script setup lang="ts">
import { useNotes, type Note } from '~/composables/useNotes';

const route = useRoute();
const router = useRouter();
const id = String(route.params.id);
const { getById, remove } = useNotes();

const note = ref<Note | null>(null);
const html = computed(() => {
  const text = note.value?.content || '';
  // naive markdown-ish conversion for readability
  const escaped = text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return escaped
    .replace(/^# (.*$)/gim, '<h2>$1</h2>')
    .replace(/^## (.*$)/gim, '<h3>$1</h3>')
    .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>');
});

onMounted(async () => {
  note.value = await getById(id);
});

function formatDate(s?: string) {
  if (!s) return '';
  try { return new Date(s).toLocaleString(); } catch { return s; }
}

async function del() {
  if (!note.value) return;
  if (confirm('Delete this note?')) {
    await remove(note.value.id);
    router.push('/');
  }
}
</script>

<style scoped>
.view { padding: 16px; }
.meta { display: flex; gap: 8px; margin: 6px 0 12px; }
.content { color: #1f2937; line-height: 1.6; }
.content h2 { margin: 16px 0 8px; }
.content h3 { margin: 12px 0 6px; }
</style>
