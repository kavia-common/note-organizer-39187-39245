<template>
  <NuxtLink class="note card" :to="`/notes/view/${note.id}`">
    <div class="head">
      <h3 class="title">{{ note.title || 'Untitled' }}</h3>
      <span class="date">{{ formatDate(note.updatedAt || note.createdAt) }}</span>
    </div>
    <p class="excerpt">{{ note.content?.slice(0, 140) || 'No content yet...' }}</p>
    <div class="actions">
      <NuxtLink class="btn ghost" :to="`/notes/${note.id}`">Edit</NuxtLink>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
export interface NoteDTO {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  starred?: boolean;
}

defineProps<{ note: NoteDTO }>();

function formatDate(s?: string) {
  if (!s) return '';
  try {
    const d = new Date(s);
    return d.toLocaleString();
  } catch {
    return s;
  }
}
</script>

<style scoped>
.note {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-decoration: none;
  color: inherit;
  transition: transform .15s ease, box-shadow .15s ease;
  border-radius: var(--radius-md);
}
.note:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
.head {
  display: flex; gap: 10px; align-items: center;
}
.title {
  margin: 0; font-size: 16px; font-weight: 700;
}
.date {
  margin-left: auto;
  font-size: 12px; color: var(--color-muted);
}
.excerpt {
  margin: 0; color: #374151; line-height: 1.4;
}
.actions {
  display: flex; gap: 8px; margin-top: 6px;
}
</style>
