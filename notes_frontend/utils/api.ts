import type { Note } from '~/composables/useNotes';

// PUBLIC_INTERFACE
export function getRuntimeConfigSafe() {
  /**
   * Returns relevant public runtime config and parsed feature flags.
   */
  const config = useRuntimeConfig();
  const publicConfig = (config?.public ?? {}) as Record<string, any>;

  const apiBase =
    publicConfig.NUXT_PUBLIC_API_BASE ||
    publicConfig.NUXT_PUBLIC_BACKEND_URL ||
    '';

  const flagsRaw = publicConfig.NUXT_PUBLIC_FEATURE_FLAGS || '';
  const flags: Record<string, boolean> = {};
  if (typeof flagsRaw === 'string' && flagsRaw.trim()) {
    flagsRaw.split(',').forEach((kv: string) => {
      const [k, v] = kv.split('=');
      if (k) flags[k.trim()] = (v ?? '1').trim() !== '0';
    });
  }

  return {
    apiBase: String(apiBase || '').replace(/\/+$/, ''),
    flags,
    env: publicConfig.NUXT_PUBLIC_NODE_ENV || process.env.NODE_ENV || 'development',
  };
}

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

// PUBLIC_INTERFACE
export function createNotesApi() {
  /**
   * Create a minimal API client. If no API base is set, return a localStorage-backed mock.
   */
  const { apiBase } = getRuntimeConfigSafe();

  if (!apiBase) {
    const STORAGE_KEY = 'nuxt-notes';
    const readAll = (): Note[] => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as Note[]) : [];
      } catch {
        return [];
      }
    };
    const writeAll = (notes: Note[]) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
      } catch { /* ignore */ }
    };

    return {
      async list(): Promise<Note[]> {
        return readAll().sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime());
      },
      async get(id: string): Promise<Note | null> {
        return readAll().find(n => n.id === id) ?? null;
      },
      async create(data: Partial<Note>): Promise<Note> {
        const now = new Date().toISOString();
        const n: Note = {
          id: crypto.randomUUID(),
          title: (data.title ?? '').trim() || 'Untitled',
          content: data.content ?? '',
          createdAt: now,
          updatedAt: now,
          starred: !!data.starred,
        };
        const all = readAll();
        all.unshift(n);
        writeAll(all);
        return n;
      },
      async update(id: string, data: Partial<Note>): Promise<Note> {
        const all = readAll();
        const idx = all.findIndex(n => n.id === id);
        if (idx === -1) throw new Error('Not found');
        const now = new Date().toISOString();
        const updated = { ...all[idx], ...data, updatedAt: now };
        all[idx] = updated;
        writeAll(all);
        return updated;
      },
      async remove(id: string): Promise<void> {
        writeAll(readAll().filter(n => n.id !== id));
      },
      seedMock() {
        const all = readAll();
        if (all.length) return;
        const now = new Date().toISOString();
        writeAll([
          { id: crypto.randomUUID(), title: 'Welcome to Ocean Notes', content: 'This is a sample note. Use the New Note button to create your own.', createdAt: now, updatedAt: now, starred: true },
          { id: crypto.randomUUID(), title: 'Nuxt 3 + Ocean theme', content: 'Clean, modern UI with subtle gradients and shadows.', createdAt: now, updatedAt: now, starred: false },
        ]);
      }
    };
  }

  const base = apiBase;

  return {
    async list(): Promise<Note[]> {
      return fetchJson<Note[]>(`${base}/notes`);
    },
    async get(id: string): Promise<Note | null> {
      try { return await fetchJson<Note>(`${base}/notes/${id}`); }
      catch { return null; }
    },
    async create(data: Partial<Note>): Promise<Note> {
      return fetchJson<Note>(`${base}/notes`, { method: 'POST', body: JSON.stringify(data) });
    },
    async update(id: string, data: Partial<Note>): Promise<Note> {
      return fetchJson<Note>(`${base}/notes/${id}`, { method: 'PUT', body: JSON.stringify(data) });
    },
    async remove(id: string): Promise<void> {
      await fetchJson<void>(`${base}/notes/${id}`, { method: 'DELETE' });
    },
    // no-op in API mode
    seedMock() {},
  };
}
