import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function GlassMark() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(() => reduced().matches);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const setting = reduced();
    const change = () => setPaused(setting.matches);
    setting.addEventListener('change', change);
    return () => setting.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    if (paused || failed) return;
    const canvas = ref.current!;
    const stage = canvas.parentElement!;
    const stand = stage.parentElement!;
    const feature = stand.closest<HTMLElement>('.feature')!;
    const target = feature.querySelector<HTMLElement>('.orbit')!;
    let disposed = false;
    let scene: ReturnType<typeof import('./glassScene').glassScene> | undefined;
    let raf = 0,
      visible = false,
      t = 0,
      previous = 0;
    let px = 0,
      py = 0,
      x = 0,
      y = 0,
      drag = false;
    let progress = 0,
      hasRendered = false;
    const mobile = matchMedia('(max-width:800px)');
    const fit = (n: number) => Math.min(1, Math.max(-1, n));
    function move(e: PointerEvent) {
      const r = stage.getBoundingClientRect();
      px = fit(((e.clientX - r.left) * 2) / r.width - 1);
      py = fit(((e.clientY - r.top) * 2) / r.height - 1);
    }
    function start(e: PointerEvent) {
      drag = true;
      stage.setPointerCapture(e.pointerId);
      move(e);
    }
    function end() {
      px = 0;
      py = 0;
      drag = false;
    }
    function place() {
      if (!scene) return;
      const from = stand.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const stacked = mobile.matches;
      const travel = stacked ? 0 : to.top + to.height / 2 - from.top - from.height / 2;
      const navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
      const start = stacked ? Math.min(window.innerHeight * 0.42, from.top + window.scrollY) : navHeight;
      progress = clamp(
        (start - from.top) / (stacked ? from.height * 0.49 + start : Math.max(1, travel * 0.87)),
      );
      const ease = progress * progress * (3 - 2 * progress);
      // Keep the mark in its own column, then dock it between the two orbiting tiles.
      const scale = stacked ? 1 : 1 - (1 - (to.width * 0.39) / from.width) * ease;
      const dx = stacked ? 0 : (to.left + to.width / 2 - from.left - from.width / 2) * ease;
      stage.style.transform = 'translate3d(' + dx + 'px,' + travel * ease + 'px,0) scale(' + scale + ')';
      feature.style.setProperty('--stage-opacity', String(stacked ? 1 : 1 - clamp((progress - 0.43) * 4)));
    }
    function size() {
      scene?.resize(stand.clientWidth);
      place();
    }
    function draw(now: number) {
      if (!scene || disposed || !visible || document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(draw);
      const delta = Math.min(0.06, (now - previous) * 0.001);
      if (delta < 0.015) return;
      previous = now;
      t += delta;
      const weight = 1 - Math.exp(-delta * (drag ? 14 : 6));
      x += (px - x) * weight;
      y += (py - y) * weight;
      scene.frame(t, x, y, progress, document.documentElement.dataset.theme === 'dark');
      if (!hasRendered) {
        stage.classList.add('rendered');
        hasRendered = true;
      }
    }
    function resume() {
      if (!raf && visible && !document.hidden && scene) raf = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      resume();
    });
    const resize = new ResizeObserver(size);
    const fail = () => {
      if (!disposed) setFailed(true);
    };
    import('./glassScene')
      .then(({ glassScene }) => {
        if (disposed) return;
        scene = glassScene(canvas, fail);
        size();
        observer.observe(stage);
        resize.observe(feature);
        resize.observe(stand);
        stage.addEventListener('pointermove', move);
        stage.addEventListener('pointerdown', start);
        stage.addEventListener('pointerup', end);
        stage.addEventListener('pointercancel', end);
        stage.addEventListener('pointerleave', end);
        canvas.addEventListener('webglcontextlost', fail);
        document.addEventListener('visibilitychange', resume);
        window.addEventListener('scroll', place, { passive: true });
      })
      .catch(fail);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resize.disconnect();
      observer.disconnect();
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerdown', start);
      stage.removeEventListener('pointerup', end);
      stage.removeEventListener('pointercancel', end);
      stage.removeEventListener('pointerleave', end);
      canvas.removeEventListener('webglcontextlost', fail);
      document.removeEventListener('visibilitychange', resume);
      window.removeEventListener('scroll', place);
      stage.classList.remove('rendered');
      stage.style.removeProperty('transform');
      feature.style.removeProperty('--stage-opacity');
      scene?.dispose();
    };
  }, [paused, failed]);

  const label = paused ? 'Play animation' : 'Pause animation';
  return (
    <div className="display-stand">
      <div className="glass-stage" aria-hidden="true">
        <img
          src="/brand/glass-640.png"
          alt=""
          width="640"
          height="640"
          fetchPriority="high"
          draggable={false}
        />
        <canvas ref={ref} />
      </div>
      {!failed && (
        <button
          className="motion-control"
          onClick={() => setPaused(!paused)}
          aria-label={label}
          title={label}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </div>
  );
}
