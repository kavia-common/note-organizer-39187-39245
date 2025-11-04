<template>
  <form class="editor card" @submit.prevent="onSave">
    <div class="row" style="justify-content: space-between;">
      <h2 class="heading">{{ isEdit ? 'Edit Note' : 'Create Note' }}</h2>
      <div class="row">
        <button type="button" class="btn ghost" @click="goBack">Cancel</button>
        <button type="submit" class="btn">Save</button>
      </div>
    </div>

    <label class="field">
      <span class="label">Title</span>
      <input class="input" type="text" v-model="local.title" placeholder="Note title" />
    </label>

    <label class="field">
      <span class="label">Content</span>
      <textarea class="textarea" v-model="local.content" placeholder="Start typing..." />
    </label>

    <div class="row" style="justify-content: flex-start; gap: 10px;">
      <label class="row" style="gap:8px;">
        <input type="checkbox" v-model="local.starred" />
        <span>Starred</span>
      </label>
      <span v-if="error" class="error">{{ error }}</span>
      <span v-if="savedAt" class="badge">Autosaved {{ savedAt }}</span>
    </div>
  </form>
</template>

<script setup lang="ts">
// PUBLIC_INTERFACE
/**
 * NoteEditor
 * Provides create/edit UI with minimal validation and autosave.
 */
import { watchDebounced } from '@vueuse/core';
import type { Note } from '~/composables/useNotes';

const props = defineProps<{ modelValue?: Note | null }>();
const emit = defineEmits<{
  (e: 'save', note: Partial<Note>): void
}>();

const router = useRouter();
const route = useRoute();
const isEdit = computed(() => !!route.params.id);

const local = reactive<Partial<Note>>({
  id: props.modelValue?.id,
  title: props.modelValue?.title ?? '',
  content: props.modelValue?.content ?? '',
  starred: props.modelValue?.starred ?? false,
});
const error = ref('');
const savedAt = ref<string | null>(null);

function validate() {
  error.value = '';
  if ((local.title ?? '').trim().length === 0) {
    error.value = 'Title is required.';
    return false;
  }
  return true;
}

function onSave() {
  if (!validate()) return;
  emit('save', { ...local });
  savedAt.value = new Date().toLocaleTimeString();
}

function goBack() { router.back(); }

// Autosave after 800ms of inactivity if valid
watchDebounced(
  () => ({ title: local.title, content: local.content, starred: local.starred }),
  () => { if (validate()) onSave(); },
  { debounce: 800, maxWait: 2000 }
);

// Keep in sync with incoming model
watch(() => props.modelValue, (v) => {
  if (!v) return;
  local.id = v.id;
  local.title = v.title;
  local.content = v.content;
  local.starred = v.starred;
});
</script>

<style scoped>
.editor {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  border: 1px solid #e5e7eb;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}
.heading { margin: 0; }
.field { display: flex; flex-direction: column; gap: 8px; }
.label { font-weight: 600; color: #374151; }
.error { color: var(--color-error); font-size: 14px; }
</style>
