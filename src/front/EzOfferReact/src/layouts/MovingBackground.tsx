import { useEffect, useRef, type RefObject, type CSSProperties } from 'react';
import '../styles/movingBackground.css';

export type MovingBackgroundProps = {
  baseStars?: number;
  connectionDistance?: number;
  maxConnections?: number;
  connectionChance?: number;
  resizeDebounceMs?: number;
  parentRef?: RefObject<HTMLElement | null>;
  width?: number;  // explicit width in CSS px, overrides window/container
  height?: number; // explicit height in CSS px, overrides window/container
  className?: string;
  style?: CSSProperties;
  zIndex?: number; // opcional para controlar sobreposição
};

export default function MovingBackground({
  baseStars = 150,
  connectionDistance = 120,
  maxConnections = 25,
  connectionChance = 0.15,
  resizeDebounceMs = 120,
  parentRef,
  width: forcedWidth,
  height: forcedHeight,
  className,
  style,
  zIndex
}: MovingBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const maybeCanvas = canvasRef.current;
    if (!maybeCanvas) {
      console.error('Canvas #starfield não encontrado');
      return;
    }

    // narrow to non-null variables for closures
    const canvas: HTMLCanvasElement = maybeCanvas;
    const maybeCtx = canvas.getContext('2d');
    if (!maybeCtx) {
      console.error('Contexto 2D não disponível no seu navegador');
      return;
    }
    const ctx: CanvasRenderingContext2D = maybeCtx;

    // Configuráveis (vindos das props)
    const cfg = {
      BASE_STARS: baseStars,
      CONNECTION_DISTANCE: connectionDistance,
      MAX_CONNECTIONS: maxConnections,
      CONNECTION_CHANCE: connectionChance,
      RESIZE_DEBOUNCE_MS: resizeDebounceMs
    } as const;

    let width = forcedWidth ?? (parentRef?.current?.clientWidth ?? window.innerWidth);
    let height = forcedHeight ?? (parentRef?.current?.clientHeight ?? window.innerHeight);
    let dpr = Math.max(1, window.devicePixelRatio || 1);

    type Star = { x: number; y: number; radius: number; alpha: number; fade: number };
    type Connection = { i: number; j: number; baseAlpha: number };

    let stars: Star[] = [];
    let connections: Connection[] = [];
    let rafId: number | null = null;
    let resizeTimer: number | undefined;
    let isPaused = false;
    let ro: ResizeObserver | null = null;

    function setSize() {
      width = forcedWidth ?? (parentRef?.current?.clientWidth ?? window.innerWidth);
      height = forcedHeight ?? (parentRef?.current?.clientHeight ?? window.innerHeight);
      dpr = Math.max(1, window.devicePixelRatio || 1);

      // size visual (CSS pixels)
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';

      // size em device pixels
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));

      // reset transform e escala para dpr — usamos coords em CSS pixels no resto do código
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    }

    const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

    function generateStars() {
      stars = [];
      connections = [];

      // ajusta quantidade de estrelas com base no tamanho da tela (evita over/under)
      const areaScale = Math.sqrt((width * height) / (1366 * 768));
      const numStars = Math.max(40, Math.min(500, Math.round(cfg.BASE_STARS * areaScale)));

      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.6 + 0.4,
          alpha: Math.random(),
          fade: (Math.random() * 0.02 + 0.004) * (Math.random() < 0.5 ? 1 : -1)
        });
      }

      // candidates por proximidade + chance
      const candidates: Array<{ i: number; j: number; dist: number }> = [];
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist <= cfg.CONNECTION_DISTANCE && Math.random() < cfg.CONNECTION_CHANCE) {
            candidates.push({ i, j, dist });
          }
        }
      }

      // fallback: se não teve candidatos, conecta alguns vizinhos próximos
      if (candidates.length === 0) {
        for (let i = 0; i < stars.length; i++) {
          let best: number | null = null;
          let bestDist = Infinity;
          for (let j = 0; j < stars.length; j++) {
            if (i === j) continue;
            const d = Math.hypot(stars[i].x - stars[j].x, stars[i].y - stars[j].y);
            if (d < bestDist) { bestDist = d; best = j; }
          }
          if (best !== null && bestDist <= cfg.CONNECTION_DISTANCE * 1.5) {
            candidates.push({ i, j: best, dist: bestDist });
          }
        }
      }

      // embaralha candidatos e pega até MAX_CONNECTIONS
      for (let k = candidates.length - 1; k > 0; k--) {
        const r = Math.floor(Math.random() * (k + 1));
        [candidates[k], candidates[r]] = [candidates[r], candidates[k]];
      }

      const take = Math.min(cfg.MAX_CONNECTIONS, candidates.length);
      for (let k = 0; k < take; k++) {
        const c = candidates[k];
        connections.push({ i: c.i, j: c.j, baseAlpha: Math.random() * 0.35 + 0.12 });
      }

      //console.log('Starfield gerado:', { stars: stars.length, connections: connections.length });
    }

    function animate() {
      if (isPaused) {
        return; // não agenda próximo frame
      }
      try {
        // limpa (coords em CSS pixels)
        ctx.clearRect(0, 0, width, height);

        // desenha estrelas
        for (const s of stars) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          const a = clamp(s.alpha, 0, 1);
          ctx.fillStyle = `rgba(0, 123, 255, ${a.toFixed(3)})`;
          ctx.fill();

          s.alpha += s.fade;
          if (s.alpha <= 0) { s.alpha = 0; s.fade = Math.abs(s.fade); }
          else if (s.alpha >= 1) { s.alpha = 1; s.fade = -Math.abs(s.fade); }
        }

        // desenha conexões (opacidade acompanha brilho médio dos dois nós)
        for (const c of connections) {
          const a = stars[c.i].alpha;
          const b = stars[c.j].alpha;
          const vis = clamp((a + b) / 2, 0, 1);
          let lineAlpha = c.baseAlpha * vis;
          const minScaled = 0.02 * vis;
          lineAlpha = Math.max(lineAlpha, minScaled);

          if (lineAlpha > 0.001) {
            ctx.beginPath();
            ctx.moveTo(stars[c.i].x, stars[c.i].y);
            ctx.lineTo(stars[c.j].x, stars[c.j].y);
            ctx.strokeStyle = `rgba(0, 123, 255, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

      } catch (err) {
        console.error('Erro na animação do starfield:', err);
        if (rafId) cancelAnimationFrame(rafId);
        return;
      }

      rafId = requestAnimationFrame(animate);
    }

    function start() {
      setSize();
      generateStars();
      if (rafId) cancelAnimationFrame(rafId);
      animate();
    }

    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => { start(); }, cfg.RESIZE_DEBOUNCE_MS);
    };

    // Page Visibility API — pausa quando a aba estiver oculta
    const onVisibility = () => {
      const hidden = typeof document !== 'undefined' && document.visibilityState === 'hidden';
      if (hidden) {
        isPaused = true;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else {
        if (isPaused) {
          isPaused = false;
          if (!rafId) rafId = requestAnimationFrame(animate);
        }
      }
    };

    // Observa tamanho do container, se fornecido; caso contrário, usa resize da janela
    if (!forcedWidth && !forcedHeight && parentRef?.current && 'ResizeObserver' in window) {
      ro = new ResizeObserver(() => onResize());
      ro.observe(parentRef.current);
    } else {
      window.addEventListener('resize', onResize);
    }
    document.addEventListener('visibilitychange', onVisibility);

    // inicializa
    start();

    // cleanup ao desmontar
    return () => {
      if (ro && parentRef?.current) {
        try { ro.unobserve(parentRef.current); } catch {}
      }
      if (ro) { try { ro.disconnect(); } catch {} }
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeTimer) window.clearTimeout(resizeTimer);
    };
  }, [
    baseStars,
    connectionDistance,
    maxConnections,
    connectionChance,
    resizeDebounceMs,
    parentRef,
    forcedWidth,
    forcedHeight
  ]);

  return (
    <canvas
      id="starfield"
      ref={canvasRef}
      className={`starfield-canvas${className ? ` ${className}` : ''}`}
      style={{ ...(zIndex !== undefined ? { zIndex } : {}), ...style }}
    />
  );
}