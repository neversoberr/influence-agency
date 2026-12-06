'use client';

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import {
  EMPTY_STATE,
  SERVER_SNAPSHOT,
  addCreator,
  activeList,
  clearList,
  createList,
  deleteList,
  hasCreator,
  readState,
  removeCreator,
  renameList,
  selectList,
  serialiseState,
  setNote,
  subscribe,
  toggleCreator,
  writeState,
  type ShortlistState,
} from '@/lib/shortlist';

/**
 * Reads the shortlist from localStorage on the client and keeps every subscriber
 * in sync (including other tabs). Server render returns an empty snapshot, so
 * components must treat `ready === false` as "not yet hydrated".
 */
export function useShortlist() {
  const raw = useSyncExternalStore(
    subscribe,
    () => serialiseState(readState()),
    () => SERVER_SNAPSHOT
  );

  const state = useMemo<ShortlistState>(() => JSON.parse(raw), [raw]);
  // Hydration flag, not a snapshot comparison: an empty shortlist on the client
  // serialises to the same string as the server snapshot, so comparing the two
  // would leave the UI stuck in its loading state.
  const ready = useHydrated();
  const list = state.lists.length ? activeList(state) : activeList(EMPTY_STATE);
  const ids = list?.items.map((i) => i.creatorId) ?? [];

  const commit = useCallback((next: ShortlistState) => writeState(next), []);

  return {
    ready,
    state,
    list,
    ids,
    count: ids.length,
    has: (creatorId: string) => ids.includes(creatorId),
    add: (creatorId: string) => commit(addCreator(readState(), creatorId)),
    remove: (creatorId: string) => commit(removeCreator(readState(), creatorId)),
    toggle: (creatorId: string) => commit(toggleCreator(readState(), creatorId)),
    note: (creatorId: string, note: string) => commit(setNote(readState(), creatorId, note)),
    clear: () => commit(clearList(readState())),
    rename: (name: string) => commit(renameList(readState(), name)),
    create: (name?: string) => commit(createList(readState(), name)),
    select: (id: string) => commit(selectList(readState(), id)),
    removeList: (id: string) => commit(deleteList(readState(), id)),
  };
}

/** Client-only flag so components can avoid rendering persisted state on the server. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

export { hasCreator };
