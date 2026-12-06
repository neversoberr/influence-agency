'use client';

/**
 * GATEZERO shortlist store.
 *
 * Demo-mode, client-side only: shortlists live in localStorage so a brand can build,
 * annotate and export a list without an account or a database. No personal data is
 * stored; only creator ids, notes and a list name.
 *
 * Shape on disk:
 *   gz.shortlists.v1 -> { lists: Shortlist[]; activeId: string }
 */

export type ShortlistItem = {
  creatorId: string;
  /** Free-text note the brand leaves for the desk or for itself. */
  note?: string;
  addedAt: string;
};

export type Shortlist = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  items: ShortlistItem[];
};

export type ShortlistState = {
  lists: Shortlist[];
  activeId: string;
};

const KEY = 'gz.shortlists.v1';
const EVENT = 'gz-shortlist-change';

export const MAX_SHORTLISTS = 8;
export const MAX_ITEMS = 24;
export const NOTE_LIMIT = 140;

const now = () => new Date().toISOString();

function newId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID().slice(0, 8);
  return Math.random().toString(36).slice(2, 10);
}

export function emptyShortlist(name = 'Untitled shortlist'): Shortlist {
  const stamp = now();
  return { id: newId(), name, createdAt: stamp, updatedAt: stamp, items: [] };
}

/**
 * Fixed empty state. It must be referentially stable because it doubles as the
 * server snapshot for `useSyncExternalStore` — generating a fresh id per call
 * would re-render forever.
 */
export const EMPTY_STATE: ShortlistState = {
  lists: [{ id: 'default', name: 'Campaign 01', createdAt: '1970-01-01T00:00:00.000Z', updatedAt: '1970-01-01T00:00:00.000Z', items: [] }],
  activeId: 'default',
};

export function emptyState(): ShortlistState {
  return EMPTY_STATE;
}

function isShortlist(value: unknown): value is Shortlist {
  if (!value || typeof value !== 'object') return false;
  const v = value as Shortlist;
  return typeof v.id === 'string' && typeof v.name === 'string' && Array.isArray(v.items);
}

export function sanitiseState(raw: unknown): ShortlistState {
  const fallback = emptyState();
  if (!raw || typeof raw !== 'object') return fallback;
  const candidate = raw as ShortlistState;
  const lists = Array.isArray(candidate.lists) ? candidate.lists.filter(isShortlist) : [];
  if (lists.length === 0) return fallback;
  const clean = lists.slice(0, MAX_SHORTLISTS).map((l) => ({
    ...l,
    items: l.items
      .filter((i) => i && typeof i.creatorId === 'string')
      .slice(0, MAX_ITEMS)
      .map((i) => ({
        creatorId: i.creatorId,
        note: typeof i.note === 'string' ? i.note.slice(0, NOTE_LIMIT) : undefined,
        addedAt: typeof i.addedAt === 'string' ? i.addedAt : now(),
      })),
  }));
  const activeId = clean.some((l) => l.id === candidate.activeId) ? candidate.activeId : clean[0].id;
  return { lists: clean, activeId };
}

export function readState(): ShortlistState {
  if (typeof window === 'undefined') return emptyState();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY_STATE;
    return sanitiseState(JSON.parse(raw));
  } catch {
    return emptyState();
  }
}

export function writeState(state: ShortlistState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Quota or private mode: the UI still works for this session.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribe(listener: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handler = () => listener();
  window.addEventListener(EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

/* ------------------------------------------------------------------ */
/* Pure operations — used by the store and by the export/share views. */
/* ------------------------------------------------------------------ */

export function activeList(state: ShortlistState): Shortlist {
  return state.lists.find((l) => l.id === state.activeId) ?? state.lists[0];
}

export function hasCreator(state: ShortlistState, creatorId: string) {
  return activeList(state).items.some((i) => i.creatorId === creatorId);
}

export function addCreator(state: ShortlistState, creatorId: string): ShortlistState {
  const list = activeList(state);
  if (list.items.some((i) => i.creatorId === creatorId) || list.items.length >= MAX_ITEMS) return state;
  return patchList(state, list.id, (l) => ({
    ...l,
    items: [...l.items, { creatorId, addedAt: now() }],
  }));
}

export function removeCreator(state: ShortlistState, creatorId: string): ShortlistState {
  const list = activeList(state);
  return patchList(state, list.id, (l) => ({
    ...l,
    items: l.items.filter((i) => i.creatorId !== creatorId),
  }));
}

export function toggleCreator(state: ShortlistState, creatorId: string): ShortlistState {
  return hasCreator(state, creatorId) ? removeCreator(state, creatorId) : addCreator(state, creatorId);
}

export function setNote(state: ShortlistState, creatorId: string, note: string): ShortlistState {
  const list = activeList(state);
  return patchList(state, list.id, (l) => ({
    ...l,
    items: l.items.map((i) =>
      i.creatorId === creatorId ? { ...i, note: note.slice(0, NOTE_LIMIT) } : i
    ),
  }));
}

export function clearList(state: ShortlistState): ShortlistState {
  const list = activeList(state);
  return patchList(state, list.id, (l) => ({ ...l, items: [] }));
}

export function renameList(state: ShortlistState, name: string): ShortlistState {
  return patchList(state, activeList(state).id, (l) => ({ ...l, name: name.slice(0, 60) || 'Untitled shortlist' }));
}

export function createList(state: ShortlistState, name?: string): ShortlistState {
  if (state.lists.length >= MAX_SHORTLISTS) return state;
  const list = emptyShortlist(name || `Campaign ${String(state.lists.length + 1).padStart(2, '0')}`);
  return { lists: [...state.lists, list], activeId: list.id };
}

export function selectList(state: ShortlistState, id: string): ShortlistState {
  return state.lists.some((l) => l.id === id) ? { ...state, activeId: id } : state;
}

export function deleteList(state: ShortlistState, id: string): ShortlistState {
  const lists = state.lists.filter((l) => l.id !== id);
  if (lists.length === 0) return emptyState();
  return { lists, activeId: state.activeId === id ? lists[0].id : state.activeId };
}

function patchList(
  state: ShortlistState,
  id: string,
  patch: (list: Shortlist) => Shortlist
): ShortlistState {
  return {
    ...state,
    lists: state.lists.map((l) => (l.id === id ? { ...patch(l), updatedAt: now() } : l)),
  };
}

/** Stable key used by `useSyncExternalStore` so the snapshot never churns. */
export function serialiseState(state: ShortlistState) {
  return JSON.stringify(state);
}

/** Server snapshot — the same string every time, so hydration is deterministic. */
export const SERVER_SNAPSHOT = serialiseState(EMPTY_STATE);
