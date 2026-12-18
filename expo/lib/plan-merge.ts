/**
 * Brings a saved plan's cards and this phone's cards together. `base` is the list both agreed on last time
 * (null on a first sign-in): a card removed on either side since then stays removed, one added on either side stays.
 */
export function mergeHeld(saved: readonly string[], local: readonly string[], base: readonly string[] | null): string[] {
  if (!base) return [...saved, ...local.filter((id) => !saved.includes(id))];
  const kept = saved.filter((id) => !(base.includes(id) && !local.includes(id)));
  return [...kept, ...local.filter((id) => !base.includes(id) && !kept.includes(id))];
}

export const sameCards = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((id, i) => id === b[i]);
