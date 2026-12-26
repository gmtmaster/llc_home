// One browser frame for all queued effects. Each callback opts into its next frame.
const pending = new Map<number, FrameRequestCallback>();
let sequence = 0;
let scheduled = false;

function flush(time: number) {
  scheduled = false;
  const batch = [...pending.keys()];
  for (const id of batch) {
    const callback = pending.get(id);
    pending.delete(id);
    callback?.(time);
  }
}

export function nextFrame(callback: FrameRequestCallback) {
  const id = ++sequence;
  pending.set(id, callback);
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(flush);
  }
  return id;
}

export function cancelFrame(id: number) {
  pending.delete(id);
}
