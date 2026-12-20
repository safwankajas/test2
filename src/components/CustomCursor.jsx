import React, { useEffect, useRef, useState } from 'react';

const SNAP_SELECTOR = 'a, button, [role="button"], summary, label';
const ROTATE_SELECTOR = '.d, .d canvas';
const TEXT_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

const isFinePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine) and (hover: hover)').matches;

const lerp = (a, b, t) => a + (b - a) * t;

const getSnapMetrics = (el) => {
  const rect = el.getBoundingClientRect();
  const cs = window.getComputedStyle(el);
  const rawRadius = parseFloat(cs.borderTopLeftRadius) || 0;
  const isLarge = rect.width > 220 && rect.height > 140;
  const pad = isLarge ? 3 : 6;
  const w = rect.width + pad * 2;
  const h = rect.height + pad * 2;
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = rawRadius > 0 ? Math.min(rawRadius + pad, Math.min(w, h) / 2) : 8;
  return { x, y, w, h, radius };
};

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(isFinePointer);
  const ringRef = useRef(null);
  const rotateIconRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const handleChange = (e) => setEnabled(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const posLerp = prefersReducedMotion ? 1 : 0.34;
    const shapeLerp = prefersReducedMotion ? 1 : 0.24;

    const state = {
      pointerX: -100,
      pointerY: -100,
      x: -100,
      y: -100,
      w: 32,
      h: 32,
      radius: 999,
      targetX: -100,
      targetY: -100,
      targetW: 32,
      targetH: 32,
      targetRadius: 999,
      mode: 'default', // 'default' | 'snap' | 'rotate' | 'text'
      snapEl: null,
      avatarHovered: false,
      visible: false,
      pressed: false,
      initialized: false,
      iconAngle: 0,
    };

    const resolveTarget = (target) => {
      const el = target instanceof Element ? target : null;
      if (!el) {
        state.mode = 'default';
        state.snapEl = null;
        return;
      }

      if (el.closest(TEXT_INPUT_SELECTOR)) {
        state.mode = 'text';
        state.snapEl = null;
        return;
      }

      const snapHost = el.closest(SNAP_SELECTOR);
      if (snapHost && !snapHost.hasAttribute('data-no-cursor-snap')) {
        const innerSnap = snapHost.querySelector('[data-cursor-snap]');
        state.snapEl = innerSnap || snapHost;
        state.mode = 'snap';
        return;
      }

      if (state.avatarHovered && el.closest(ROTATE_SELECTOR)) {
        state.mode = 'rotate';
        state.snapEl = null;
        return;
      }

      state.mode = 'default';
      state.snapEl = null;
    };

    const updateTargets = () => {
      if (state.mode === 'snap' && state.snapEl && state.snapEl.isConnected) {
        const m = getSnapMetrics(state.snapEl);
        const pressShrink = state.pressed ? 0.94 : 1;
        state.targetX = m.x;
        state.targetY = m.y;
        state.targetW = m.w * pressShrink;
        state.targetH = m.h * pressShrink;
        state.targetRadius = m.radius;
        return;
      }

      if (state.mode === 'rotate') {
        const size = state.pressed ? 48 : 56;
        state.targetX = state.pointerX;
        state.targetY = state.pointerY;
        state.targetW = size;
        state.targetH = size;
        state.targetRadius = size / 2;
        return;
      }

      const size = state.pressed ? 24 : 32;
      state.targetX = state.pointerX;
      state.targetY = state.pointerY;
      state.targetW = size;
      state.targetH = size;
      state.targetRadius = size / 2;
    };

    const applyVisuals = () => {
      const el = ringRef.current;
      const icon = rotateIconRef.current;
      if (!el) return;

      el.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) translate(-50%, -50%)`;
      el.style.width = `${state.w}px`;
      el.style.height = `${state.h}px`;
      el.style.borderRadius = `${state.radius}px`;

      const show = state.visible && state.mode !== 'text';
      el.style.opacity = show ? '1' : '0';

      if (state.mode === 'snap') {
        el.style.mixBlendMode = 'normal';
        el.style.borderColor = 'rgba(255, 255, 255, 0.9)';
        el.style.backgroundColor = 'rgba(145, 94, 255, 0.08)';
        el.style.boxShadow =
          '0 0 18px rgba(145, 94, 255, 0.28), inset 0 0 10px rgba(255, 255, 255, 0.06)';
        el.style.backdropFilter = 'none';
      } else if (state.mode === 'rotate') {
        el.style.mixBlendMode = 'normal';
        el.style.borderColor = state.pressed
          ? 'rgba(196, 181, 253, 0.95)'
          : 'rgba(255, 255, 255, 0.85)';
        el.style.backgroundColor = state.pressed
          ? 'rgba(145, 94, 255, 0.22)'
          : 'rgba(5, 8, 22, 0.42)';
        el.style.boxShadow = '0 0 20px rgba(5, 8, 22, 0.45)';
        el.style.backdropFilter = 'blur(3px)';
      } else {
        el.style.mixBlendMode = 'difference';
        el.style.borderColor = 'rgba(255, 255, 255, 0.95)';
        el.style.backgroundColor = 'transparent';
        el.style.boxShadow = 'none';
        el.style.backdropFilter = 'none';
      }

      if (icon) {
        const showIcon = state.mode === 'rotate' && state.visible;
        icon.style.opacity = showIcon ? '1' : '0';
        icon.style.transform = `scale(${showIcon ? (state.pressed ? 0.88 : 1) : 0.6}) rotate(${state.iconAngle}deg)`;
      }
    };

    let rafId = null;

    const tick = () => {
      updateTargets();

      const tPos = state.mode === 'snap' ? shapeLerp : posLerp;
      state.x = lerp(state.x, state.targetX, tPos);
      state.y = lerp(state.y, state.targetY, tPos);
      state.w = lerp(state.w, state.targetW, shapeLerp);
      state.h = lerp(state.h, state.targetH, shapeLerp);
      state.radius = lerp(state.radius, state.targetRadius, shapeLerp);

      if (state.mode === 'rotate' && !prefersReducedMotion) {
        state.iconAngle = (state.iconAngle + (state.pressed ? 2.4 : 0.55)) % 360;
      }

      applyVisuals();

      const stillMoving =
        state.mode === 'snap' ||
        (state.mode === 'rotate' && state.visible && !prefersReducedMotion) ||
        Math.abs(state.targetX - state.x) > 0.15 ||
        Math.abs(state.targetY - state.y) > 0.15 ||
        Math.abs(state.targetW - state.w) > 0.15 ||
        Math.abs(state.targetH - state.h) > 0.15 ||
        Math.abs(state.targetRadius - state.radius) > 0.25;

      if (stillMoving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        state.x = state.targetX;
        state.y = state.targetY;
        state.w = state.targetW;
        state.h = state.targetH;
        state.radius = state.targetRadius;
        applyVisuals();
        rafId = null;
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      state.pointerX = e.clientX;
      state.pointerY = e.clientY;

      if (!state.initialized) {
        state.x = e.clientX;
        state.y = e.clientY;
        state.initialized = true;
      }

      if (!(state.pressed && state.mode === 'rotate')) {
        resolveTarget(e.target);
      }
      state.visible = true;
      updateTargets();
      schedule();
    };

    const onPointerDown = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      state.pressed = true;
      updateTargets();
      schedule();
    };

    const onPointerUp = (e) => {
      state.pressed = false;
      const el =
        e && typeof e.clientX === 'number'
          ? document.elementFromPoint(e.clientX, e.clientY)
          : null;
      if (el) resolveTarget(el);
      updateTargets();
      schedule();
    };

    const onScroll = () => {
      if (!state.visible) return;
      const el = document.elementFromPoint(state.pointerX, state.pointerY);
      resolveTarget(el);
      updateTargets();
      schedule();
    };

    const onAvatarHover = (e) => {
      state.avatarHovered = Boolean(e?.detail);
      if (!(state.pressed && state.mode === 'rotate')) {
        const el =
          state.visible && state.pointerX >= 0
            ? document.elementFromPoint(state.pointerX, state.pointerY)
            : null;
        resolveTarget(el);
        updateTargets();
        schedule();
      }
    };

    const onMouseLeave = () => {
      state.visible = false;
      state.avatarHovered = false;
      state.snapEl = null;
      applyVisuals();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('avatar-hover', onAvatarHover);
    window.addEventListener('blur', onMouseLeave);
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('avatar-hover', onAvatarHover);
      window.removeEventListener('blur', onMouseLeave);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden='true'
      style={{ opacity: 0, width: 32, height: 32, borderRadius: 999 }}
      className='fixed top-0 left-0 z-[9999] flex items-center justify-center border-[1.5px] border-white/95 bg-transparent pointer-events-none transition-[opacity,border-color,background-color,box-shadow] duration-150 will-change-[transform,width,height,border-radius]'
    >
      <svg
        ref={rotateIconRef}
        viewBox='0 0 24 24'
        fill='none'
        stroke='white'
        strokeWidth='1.9'
        strokeLinecap='round'
        strokeLinejoin='round'
        style={{ opacity: 0 }}
        className='absolute w-6 h-6 transition-opacity duration-150 will-change-transform'
      >
        <path d='M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8' />
        <path d='M3 3v5h5' />
        <path d='M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16' />
        <path d='M16 16h5v5' />
      </svg>
    </div>
  );
};

export default CustomCursor;
