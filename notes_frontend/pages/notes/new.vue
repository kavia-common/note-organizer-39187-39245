<template>
  <div>
    <NoteEditor :model-value="blank" @save="save" />
  </div>
</template>

<script setup lang="ts">
import NoteEditor from '~/components/NoteEditor.vue';
import { useNotes, type Note } from '~/composables/useNotes';

const { create } = useNotes();
const router = useRouter();

const blank: Partial<Note> = {
  title: '',
  content: '',
  starred: false,
};

async function save(data: Partial<Note>) {
  const created = await create({
    title: data.title ?? '',
    content: data.content ?? '',
    starred: !!data.starred,
  });
  router.push(`/notes/${created.id}`);
}
</script>
