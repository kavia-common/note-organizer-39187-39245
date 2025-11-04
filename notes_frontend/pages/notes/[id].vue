<template>
  <div>
    <div v-if="!note && !loading" class="card" style="padding:16px;">Note not found.</div>
    <NoteEditor v-else :model-value="note" @save="save" />
  </div>
</template>

<script setup lang="ts">
import { useNotes, type Note } from '~/composables/useNotes';
import NoteEditor from '~/components/NoteEditor.vue';

const route = useRoute();
const id = String(route.params.id);
const { getById, update } = useNotes();

const note = ref<Note | null>(null);
const loading = ref(true);

onMounted(async () => {
  note.value = await getById(id);
  loading.value = false;
});

async function save(data: Partial<Note>) {
  if (!note.value) return;
  const updated = await update(note.value.id, data);
  note.value = updated;
}
</script>
