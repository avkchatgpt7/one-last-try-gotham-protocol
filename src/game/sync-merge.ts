import type { Save } from "./logic";

export function mergeSaves(local: Save, remote: Save): Save {
  // Never apply old positional checkmarks to the new atomic task catalogue.
  // Preserve account history while the new plan's completion state stays authoritative.
  if (local.v !== remote.v) {
    const nights = new Map<string, Save["records"]["nights"][number]>();
    for (const n of [...(remote.records?.nights || []), ...(local.records?.nights || [])]) {
      const key = `${n.run || 0}:${n.day}:${n.legacy ? 1 : 0}`; const old = nights.get(key);
      if (!old || n.xp > old.xp) nights.set(key, n);
    }
    const notes = new Map((remote.notes || []).map(n => [n.id, n]));
    for (const n of local.notes || []) if (!notes.has(n.id)) notes.set(n.id, n);
    return { ...local, notes: [...notes.values()], seen: [...new Set([...(local.seen || []), ...(remote.seen || [])])], vigil: Math.max(local.vigil || 0, remote.vigil || 0), records: { best: Math.max(local.records?.best || 0, remote.records?.best || 0), campaigns: Math.max(local.records?.campaigns || 1, remote.records?.campaigns || 1), nights: [...nights.values()].sort((a,b) => b.xp-a.xp).slice(0,7) } };
  }
  const localRun = local.records?.campaigns || 1; const remoteRun = remote.records?.campaigns || 1;
  if (localRun !== remoteRun) return localRun > remoteRun ? local : remote;
  // Merge each task's latest explicit action. Tombstones preserve unchecks
  // across devices, so a stale completion cannot resurrect a removed check.
  const done: Save["done"] = {};
  const removed: Record<string, number> = {};
  const ids = new Set([...Object.keys(local.done || {}), ...Object.keys(remote.done || {}), ...Object.keys(local.removed || {}), ...Object.keys(remote.removed || {})]);
  for (const id of ids) {
    const candidates = [
      local.done?.[id] && { at: local.done[id].at, complete: true, value: local.done[id] },
      remote.done?.[id] && { at: remote.done[id].at, complete: true, value: remote.done[id] },
      Number.isFinite(local.removed?.[id]) && { at: local.removed[id], complete: false },
      Number.isFinite(remote.removed?.[id]) && { at: remote.removed[id], complete: false },
    ].filter(Boolean) as { at: number; complete: boolean; value?: Save["done"][string] }[];
    candidates.sort((a, b) => a.at - b.at || Number(b.complete) - Number(a.complete));
    const latest = candidates[candidates.length - 1];
    if (!latest) continue;
    if (latest.complete && latest.value) done[id] = latest.value;
    else removed[id] = latest.at;
  }
  const notes = new Map((remote.notes || []).map(n => [n.id, n]));
  for (const n of local.notes || []) if (!notes.has(n.id)) notes.set(n.id, n);
  const nights = new Map<string, Save["records"]["nights"][number]>();
  for (const n of [...(remote.records?.nights || []), ...(local.records?.nights || [])]) {
    const key = `${n.run || 0}:${n.day}:${n.legacy ? 1 : 0}`; const old = nights.get(key);
    if (!old || n.xp > old.xp) nights.set(key, n);
  }
  const gates = { ...(remote.gates || {}) };
  const gateAt = { ...(remote.gateAt || {}) };
  for (const [id, mask] of Object.entries(local.gates || {})) {
    if (!Object.prototype.hasOwnProperty.call(gates, id) || (local.gateAt?.[id] || 0) >= (gateAt[id] || 0)) {
      gates[id] = mask;
      gateAt[id] = local.gateAt?.[id] || 0;
    }
  }
  return { ...remote, ...local, done, removed, notes: [...notes.values()], gates, gateAt, seen: [...new Set([...(remote.seen || []), ...(local.seen || [])])], day: Math.max(local.day || 1, remote.day || 1), vigil: Math.max(local.vigil || 0, remote.vigil || 0), muted: local.muted, records: { best: Math.max(local.records?.best || 0, remote.records?.best || 0), campaigns: Math.max(local.records?.campaigns || 1, remote.records?.campaigns || 1), nights: [...nights.values()].sort((a,b) => b.xp-a.xp).slice(0,7) } };
}
