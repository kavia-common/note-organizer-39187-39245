import { createNotesApi, getRuntimeConfigSafe } from '~/utils/api';

export type Note = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  starred?: boolean;
};

// PUBLIC_INTERFACE
export function useNotes() {
  /**
   * Provides a reactive store for notes with CRUD operations.
   * Uses API client if NUXT_PUBLIC_API_BASE is set, otherwise localStorage.
   */
  const api = createNotesApi();
  const { env } = getRuntimeConfigSafe();

  const notes = useState<Note[]>('notes', () => []);
  const loading = useState<boolean>('notes_loading', () => false);
  const error = useState<string | null>('notes_error', () => null);
  const initialized = useState<boolean>('notes_initialized', () => false);

  async function init() {
    if (initialized.value) return;
    loading.value = true;
    error.value = null;
    try {
      // Seed mock when local mode is used
      (api as any).seedMock?.();

      notes.value = await api.list();
      initialized.value = true;
    } catch (e: any) {
      error.value = e?.message || String(e);
    } finally {
      loading.value = false;
    }
  }

  async function refresh() {
    loading.value = true;
    try {
      notes.value = await api.list();
    } finally {
      loading.value = false;
    }
  }

  async function getById(id: string): Promise<Note | null> {
    try {
      return await api.get(id);
    } catch {
      return null;
    }
  }

  async function create(data: Partial<Note>) {
    const created = await api.create(data);
    notes.value = [created, ...notes.value];
    return created;
  }

  async function update(id: string, data: Partial<Note>) {
    const updated = await api.update(id, data);
    const idx = notes.value.findIndex(n => n.id === id);
    if (idx >= 0) notes.value[idx] = updated;
    return updated;
  }

  async function remove(id: string) {
    await api.remove(id);
    notes.value = notes.value.filter(n => n.id !== id);
  }

  const filtered = (q: string) => {
    const s = (q || '').toLowerCase().trim();
    if (!s) return notes.value;
    return notes.value.filter(n =>
      n.title.toLowerCase().includes(s) || (n.content || '').toLowerCase().includes(s)
    );
  };

  return {
    env,
    notes,
    loading,
    error,
    initialized,
    init,
    refresh,
    getById,
    create,
    update,
    remove,
    filtered,
  };
}
