import * as React from 'react';

/**
 * Whether a search around a pin is shown, as `useSyncExternalStore` reads it.
 *
 * A store for the same reason as `overlaysStore`: the search lives inside the
 * geovis provider, where `MapPanel` reads it and writes it here, while
 * `MapsView`, outside that provider, builds the spec from it.
 */
let searching = false;
const listeners = new Set<() => void>();

export const searchStore = {
  subscribe: (onStoreChange: () => void) => {
    listeners.add(onStoreChange);
    return () => {
      listeners.delete(onStoreChange);
    };
  },
  getSnapshot: () => {
    return searching;
  },
  getServerSnapshot: () => {
    return false;
  },
  set: (next: boolean) => {
    if (next === searching) return;
    searching = next;
    for (const listener of listeners) listener();
  },
};

/** Whether a search around a pin is shown, re-rendering as it opens and clears. */
export const useSearching = () => {
  return React.useSyncExternalStore(
    searchStore.subscribe,
    searchStore.getSnapshot,
    searchStore.getServerSnapshot
  );
};
