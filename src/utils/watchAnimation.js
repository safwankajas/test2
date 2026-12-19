import * as THREE from "three";

let cachedClipPromise = null;
let cachedClip = null;
let cachedError = null;

export const loadWatchAnimation = () => {
  if (!cachedClipPromise) {
    cachedError = null;
    cachedClipPromise = fetch("/animations/watch.json", { priority: "high" })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load watch animation (${res.status})`);
        }
        return res.json();
      })
      .then((json) => {
        const clip = THREE.AnimationClip.parse(json);
        cachedClip = clip;
        return clip;
      })
      .catch((err) => {
        cachedError = err;
        cachedClipPromise = null;
        throw err;
      });
  }
  return cachedClipPromise;
};

// Suspense-compatible reader so the 3D avatar waits until BOTH the GLB
// and the watch animation are ready before revealing its first frame.
export const useWatchAnimation = () => {
  if (cachedError) throw cachedError;
  if (cachedClip) return cachedClip;
  throw loadWatchAnimation();
};
