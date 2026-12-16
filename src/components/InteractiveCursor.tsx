import { useEffect, useRef, useState } from 'react';
import {
  MousePointer2,
  Sparkles,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export type CursorStyleId =
  | 'hand'
  | 'water'
  | 'goo'
  | 'aurora'
  | 'constellation'
  | 'magnetic'
  | 'trail'
  | 'invert'
  | 'drone'
  | 'off';

interface CursorOption {
  id: CursorStyleId;
  label: string;
  tag: string;
  accent: string;
  desc: string;
}

export const CURSOR_OPTIONS: CursorOption[] = [
  {
    id: 'hand',
    label: 'Frosted Hand',
    tag: 'Video Match',
    accent: '#1f1f1f',
    desc: 'Blurred silhouette behind frosted glass — click or hover links to sharpen',
  },
  {
    id: 'water',
    label: 'Water Ripples',
    tag: 'Stone Wave Physics',
    accent: '#38bdf8',
    desc: 'Realistic stone-in-water 3D waves rippling across the screen on move & click',
  },
  {
    id: 'goo',
    label: 'Mercury Goo',
    tag: 'Metaball Drops',
    accent: '#F37021',
    desc: 'Elastic liquid droplets stretching apart & melting back together',
  },
  {
    id: 'aurora',
    label: 'Aurora Spotlight',
    tag: 'Luxury Glow',
    accent: '#a855f7',
    desc: 'Morphing multi-tone silk aura with gleaming star reticle',
  },
  {
    id: 'constellation',
    label: 'Constellation Web',
    tag: 'Interactive Tech',
    accent: '#fb923c',
    desc: 'Dynamic glowing nodes wired cleanly to your cursor & scattering on click',
  },
  {
    id: 'magnetic',
    label: 'Magnetic Lens',
    tag: 'Agency Minimal',
    accent: '#F37021',
    desc: 'Crisp dot + smart morphing ring with contextual OPEN / CLICK badges',
  },
  {
    id: 'trail',
    label: 'Kinetic Ink Trail',
    tag: 'Canvas Brush',
    accent: '#ea580c',
    desc: 'Fluid ribbon brush stroke & spark particles bursting on click',
  },
  {
    id: 'invert',
    label: 'Invert Prism',
    tag: 'Editorial Lens',
    accent: '#ffffff',
    desc: 'Architectural difference disc & crosshair inverting type and visuals',
  },
  {
    id: 'drone',
    label: 'Creative Drone',
    tag: 'Brand Signature',
    accent: '#F37021',
    desc: 'Velocity-banking mini drone reticle with warm beacon spotlight',
  },
  {
    id: 'off',
    label: 'Default Cursor',
    tag: 'Off',
    accent: '#666666',
    desc: 'Turn off custom mouse animation',
  },
];

const STORAGE_KEY = 'tac_cursor_style_v1';

function getInitialStyle(): CursorStyleId {
  if (typeof window === 'undefined') return 'water';
  const param = new URLSearchParams(window.location.search).get('cursor');
  if (
    param &&
    CURSOR_OPTIONS.some((opt) => opt.id === (param as CursorStyleId))
  ) {
    return param as CursorStyleId;
  }
  const saved = window.localStorage.getItem(STORAGE_KEY) as CursorStyleId | null;
  if (saved && CURSOR_OPTIONS.some((opt) => opt.id === saved)) {
    return saved;
  }
  return 'hand';
}

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  color: string;
}

interface WebNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  radius: number;
}

const GOO_COUNT = 7;

export default function InteractiveCursor() {
  const [styleId, setStyleId] = useState<CursorStyleId>(getInitialStyle);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(true);
  const [hoverText, setHoverText] = useState<string>('');
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const primaryRef = useRef<HTMLDivElement>(null);
  const secondaryRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const mouseRef = useRef({
    x: -200,
    y: -200,
    visible: false,
    pressed: false,
    hovering: false,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine)');
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setIsFinePointer(mq.matches && !reduceMq.matches);
    update();
    mq.addEventListener('change', update);
    reduceMq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      reduceMq.removeEventListener('change', update);
    };
  }, []);

  const selectStyle = (id: CursorStyleId) => {
    setStyleId(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  };

  const cycleStyle = (dir: -1 | 1) => {
    const idx = CURSOR_OPTIONS.findIndex((o) => o.id === styleId);
    const nextIdx = (idx + dir + CURSOR_OPTIONS.length) % CURSOR_OPTIONS.length;
    selectStyle(CURSOR_OPTIONS[nextIdx].id);
  };

  // Global mouse listeners & 60fps animation engine
  useEffect(() => {
    if (!isFinePointer || styleId === 'off') return;

    let rafId = 0;
    let curX = mouseRef.current.x;
    let curY = mouseRef.current.y;
    let lagX = curX;
    let lagY = curY;
    let prevLagX = lagX;
    let lastSpawnX = curX;
    let lastSpawnY = curY;
    let smoothTilt = 0;
    let currentBlur = styleId === 'hand' ? 9 : 0;
    let currentScale = 1;
    let phase = 0;

    const trailPoints: TrailPoint[] = [];
    const particles: SparkParticle[] = [];
    const webNodes: WebNode[] = [];
    const gooPositions = Array.from({ length: GOO_COUNT }, () => ({
      x: curX,
      y: curY,
    }));

    // 2D Shallow-Water Wave Heightfield buffers (for 'water' style)
    let simW = 0;
    let simH = 0;
    let waveBuf1 = new Float32Array(0);
    let waveBuf2 = new Float32Array(0);
    let waveImg: ImageData | null = null;
    let waveOffscreen: HTMLCanvasElement | null = null;
    let waveOffCtx: CanvasRenderingContext2D | null = null;

    // Tiny offscreen metaball buffer for 'goo' (no Chromium SVG filter deadlock)
    const gooSimSize = 112;
    const gooWorldSpan = 280;
    const gooOffscreen =
      styleId === 'goo' ? document.createElement('canvas') : null;
    if (gooOffscreen) {
      gooOffscreen.width = gooSimSize;
      gooOffscreen.height = gooSimSize;
    }
    const gooOffCtx = gooOffscreen ? gooOffscreen.getContext('2d') : null;
    const gooImg = gooOffCtx
      ? gooOffCtx.createImageData(gooSimSize, gooSimSize)
      : null;

    const usesCanvas =
      styleId === 'trail' ||
      styleId === 'water' ||
      styleId === 'constellation' ||
      styleId === 'goo';

    const dropStoneImpulse = (clientX: number, clientY: number, radiusPx: number, strength: number) => {
      if (!simW || !simH) return;
      const sx = Math.round((clientX / Math.max(1, window.innerWidth)) * simW);
      const sy = Math.round((clientY / Math.max(1, window.innerHeight)) * simH);
      const rCells = Math.max(2, Math.round((radiusPx / Math.max(1, window.innerWidth)) * simW));
      const rSq = rCells * rCells;
      for (let dy = -rCells; dy <= rCells; dy += 1) {
        const py = sy + dy;
        if (py <= 1 || py >= simH - 2) continue;
        for (let dx = -rCells; dx <= rCells; dx += 1) {
          const px = sx + dx;
          if (px <= 1 || px >= simW - 2) continue;
          const distSq = dx * dx + dy * dy;
          if (distSq <= rSq) {
            const falloff = Math.cos((Math.sqrt(distSq) / rCells) * (Math.PI * 0.5));
            waveBuf1[py * simW + px] += strength * falloff;
          }
        }
      }
    };

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = styleId === 'water' ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (styleId === 'water') {
        const aspect = window.innerHeight / Math.max(1, window.innerWidth);
        simW = Math.min(240, Math.max(120, Math.round(window.innerWidth / 6)));
        simH = Math.max(80, Math.round(simW * aspect));
        waveBuf1 = new Float32Array(simW * simH);
        waveBuf2 = new Float32Array(simW * simH);
        waveOffscreen = document.createElement('canvas');
        waveOffscreen.width = simW;
        waveOffscreen.height = simH;
        waveOffCtx = waveOffscreen.getContext('2d');
        waveImg = waveOffCtx ? waveOffCtx.createImageData(simW, simH) : null;
      }
    };

    if (usesCanvas) {
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
      if (styleId === 'water' && mouseRef.current.visible) {
        dropStoneImpulse(mouseRef.current.x, mouseRef.current.y, 44, -260);
      }
    }

    const resolveHoverState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        mouseRef.current.hovering = false;
        setIsHovering(false);
        setHoverText('');
        return;
      }
      if (target.closest('[data-cursor-ui="true"]')) {
        mouseRef.current.hovering = true;
        setIsHovering(true);
        setHoverText('');
        return;
      }
      const interactive = target.closest(
        'a, button, input, textarea, select, [role="button"]'
      );
      if (interactive) {
        mouseRef.current.hovering = true;
        setIsHovering(true);
        if (interactive.tagName === 'A') {
          setHoverText('OPEN');
        } else if (
          interactive.tagName === 'INPUT' ||
          interactive.tagName === 'TEXTAREA'
        ) {
          setHoverText('TYPE');
        } else {
          setHoverText('CLICK');
        }
      } else {
        mouseRef.current.hovering = false;
        setIsHovering(false);
        setHoverText('');
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!mouseRef.current.visible) {
        curX = e.clientX;
        curY = e.clientY;
        lagX = e.clientX;
        lagY = e.clientY;
        prevLagX = e.clientX;
        lastSpawnX = e.clientX;
        lastSpawnY = e.clientY;
        for (let i = 0; i < GOO_COUNT; i += 1) {
          gooPositions[i].x = e.clientX;
          gooPositions[i].y = e.clientY;
        }
      }

      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.visible = true;
      resolveHoverState(e.target);

      const moveDist = Math.hypot(
        e.clientX - lastSpawnX,
        e.clientY - lastSpawnY
      );

      if (styleId === 'trail') {
        trailPoints.push({ x: e.clientX, y: e.clientY, life: 1 });
        if (trailPoints.length > 36) trailPoints.shift();

        if (Math.random() < 0.45) {
          particles.push({
            x: e.clientX + (Math.random() - 0.5) * 6,
            y: e.clientY + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 1.4,
            vy: (Math.random() - 0.5) * 1.4 - 0.35,
            size: Math.random() * 2.5 + 1.5,
            life: 1,
            color: Math.random() > 0.3 ? '#F37021' : '#FFFFFF',
          });
        }
      } else if (styleId === 'water' && moveDist > 10) {
        lastSpawnX = e.clientX;
        lastSpawnY = e.clientY;
        dropStoneImpulse(e.clientX, e.clientY, 22, -110);
      } else if (styleId === 'constellation' && moveDist > 22) {
        lastSpawnX = e.clientX;
        lastSpawnY = e.clientY;
        webNodes.push({
          x: e.clientX + (Math.random() - 0.5) * 26,
          y: e.clientY + (Math.random() - 0.5) * 26,
          vx: (Math.random() - 0.5) * 0.85,
          vy: (Math.random() - 0.5) * 0.85,
          life: 1,
          radius: 1.8 + Math.random() * 2.2,
        });
        if (webNodes.length > 34) webNodes.shift();
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      mouseRef.current.pressed = true;
      setIsPressed(true);

      if (styleId === 'trail') {
        for (let i = 0; i < 16; i += 1) {
          const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
          const speed = 1.8 + Math.random() * 3.2;
          particles.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 3 + 2,
            life: 1,
            color: i % 3 === 0 ? '#FFFFFF' : '#F37021',
          });
        }
      } else if (styleId === 'water') {
        // Heavy stone drop splash impulse into the water heightfield
        dropStoneImpulse(e.clientX, e.clientY, 46, -420);
      } else if (styleId === 'constellation') {
        for (let i = 0; i < 8; i += 1) {
          const angle = (Math.PI * 2 * i) / 8;
          webNodes.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(angle) * 2.4,
            vy: Math.sin(angle) * 2.4,
            life: 1,
            radius: 2.6,
          });
        }
      } else if (styleId === 'goo') {
        // Elastic pop scatter on click before snapping back together
        for (let i = 1; i < GOO_COUNT; i += 1) {
          const angle = (Math.PI * 2 * i) / (GOO_COUNT - 1);
          gooPositions[i].x += Math.cos(angle) * 38;
          gooPositions[i].y += Math.sin(angle) * 38;
        }
      }
    };

    const onMouseUp = () => {
      mouseRef.current.pressed = false;
      setIsPressed(false);
    };

    const onMouseLeave = () => {
      mouseRef.current.visible = false;
      mouseRef.current.pressed = false;
      setIsPressed(false);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const tick = () => {
      phase += 0.035;
      const targetX = mouseRef.current.x;
      const targetY = mouseRef.current.y;
      const visible = mouseRef.current.visible;
      const pressed = mouseRef.current.pressed;
      const hovering = mouseRef.current.hovering;

      curX += (targetX - curX) * 0.48;
      curY += (targetY - curY) * 0.48;

      const lagLerp =
        styleId === 'hand' ? 0.14 : styleId === 'aurora' ? 0.1 : 0.18;
      lagX += (targetX - lagX) * lagLerp;
      lagY += (targetY - lagY) * lagLerp;

      const vx = lagX - prevLagX;
      prevLagX = lagX;
      const targetTilt = Math.max(-18, Math.min(18, vx * 1.15));
      smoothTilt += (targetTilt - smoothTilt) * 0.14;

      if (styleId === 'hand') {
        const speed = Math.hypot(targetX - lagX, targetY - lagY);
        const targetBlur = pressed
          ? 0.6
          : hovering
            ? 2.2
            : Math.min(13, 6.5 + speed * 0.08);
        const targetScale = pressed ? 0.94 : hovering ? 1.03 : 1;
        currentBlur += (targetBlur - currentBlur) * 0.15;
        currentScale += (targetScale - currentScale) * 0.15;

        if (primaryRef.current) {
          primaryRef.current.style.opacity = visible
            ? pressed
              ? '0.92'
              : hovering
                ? '0.78'
                : '0.62'
            : '0';
          primaryRef.current.style.transform = `translate3d(${lagX}px, ${lagY}px, 0) translate(-46%, -44%) rotate(${smoothTilt.toFixed(2)}deg) scale(${currentScale.toFixed(3)})`;
          primaryRef.current.style.filter = `blur(${currentBlur.toFixed(2)}px)`;
        }
        if (secondaryRef.current) {
          secondaryRef.current.style.opacity = visible ? '1' : '0';
          secondaryRef.current.style.transform = `translate3d(${lagX}px, ${lagY}px, 0) translate(-50%, -50%)`;
        }
      } else if (styleId === 'water') {
        if (secondaryRef.current) {
          secondaryRef.current.style.opacity = visible ? '1' : '0';
          secondaryRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${pressed ? 0.8 : 1})`;
        }

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (canvas && ctx && waveImg && waveOffCtx && waveOffscreen && simW > 2 && simH > 2) {
          // Step 2D Wave Equation across heightfield
          const damping = 0.968;
          for (let y = 1; y < simH - 1; y += 1) {
            const row = y * simW;
            for (let x = 1; x < simW - 1; x += 1) {
              const idx = row + x;
              const nextVal =
                ((waveBuf1[idx - 1] +
                  waveBuf1[idx + 1] +
                  waveBuf1[idx - simW] +
                  waveBuf1[idx + simW]) *
                  0.5 -
                  waveBuf2[idx]) *
                damping;
              waveBuf2[idx] = nextVal;
            }
          }

          // Swap buffers
          const tmp = waveBuf1;
          waveBuf1 = waveBuf2;
          waveBuf2 = tmp;

          // Compute surface normals & specular crest / trough shading
          const data = waveImg.data;
          for (let y = 1; y < simH - 1; y += 1) {
            const row = y * simW;
            for (let x = 1; x < simW - 1; x += 1) {
              const idx = row + x;
              const nx = waveBuf1[idx - 1] - waveBuf1[idx + 1];
              const ny = waveBuf1[idx - simW] - waveBuf1[idx + simW];
              const slope = nx * 0.72 + ny * 0.72;
              const p = idx * 4;

              if (Math.abs(slope) < 0.7) {
                data[p] = 0;
                data[p + 1] = 0;
                data[p + 2] = 0;
                data[p + 3] = 0;
                continue;
              }

              if (slope > 0) {
                // Bright sunlit water crest & crystal aqua caustic highlight
                const spec = Math.min(215, slope * 3.1);
                data[p] = 218;
                data[p + 1] = 244;
                data[p + 2] = 255;
                data[p + 3] = spec;
              } else {
                // Cool wave trough shadow for realistic 3D depth on white & dark surfaces
                const shade = Math.min(185, -slope * 2.75);
                data[p] = 10;
                data[p + 1] = 44;
                data[p + 2] = 72;
                data[p + 3] = shade;
              }
            }
          }

          waveOffCtx.putImageData(waveImg, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(waveOffscreen, 0, 0, canvas.width, canvas.height);
        }
      } else if (styleId === 'goo') {
        // Lead blob tracks fast; trailing blobs chase & melt organically via 2D metaball field
        gooPositions[0].x += (targetX - gooPositions[0].x) * 0.42;
        gooPositions[0].y += (targetY - gooPositions[0].y) * 0.42;
        for (let i = 1; i < GOO_COUNT; i += 1) {
          const ease = Math.max(0.11, 0.34 - i * 0.032);
          gooPositions[i].x += (gooPositions[i - 1].x - gooPositions[i].x) * ease;
          gooPositions[i].y += (gooPositions[i - 1].y - gooPositions[i].y) * ease;
        }

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (canvas && ctx && gooImg && gooOffCtx && gooOffscreen) {
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
          if (visible) {
            const originX = gooPositions[0].x;
            const originY = gooPositions[0].y;
            const halfSpan = gooWorldSpan * 0.5;
            const scaleToSim = gooSimSize / gooWorldSpan;

            const blobs = gooPositions.map((pos, idx) => {
              const radiusPx =
                (idx === 0 ? (hovering ? 26 : 21) : Math.max(8, 18 - idx * 1.6)) *
                (pressed ? 0.88 : 1);
              const rSim = radiusPx * scaleToSim;
              return {
                cx: (pos.x - (originX - halfSpan)) * scaleToSim,
                cy: (pos.y - (originY - halfSpan)) * scaleToSim,
                rSq: rSim * rSim,
              };
            });

            const data = gooImg.data;
            for (let py = 0; py < gooSimSize; py += 1) {
              const row = py * gooSimSize;
              for (let px = 0; px < gooSimSize; px += 1) {
                let sum = 0;
                for (let b = 0; b < blobs.length; b += 1) {
                  const dx = px - blobs[b].cx;
                  const dy = py - blobs[b].cy;
                  sum += blobs[b].rSq / (dx * dx + dy * dy + 0.5);
                }
                const p = (row + px) * 4;
                if (sum < 0.86) {
                  data[p + 3] = 0;
                  continue;
                }
                const edgeAlpha = Math.min(1, (sum - 0.86) / 0.18);
                const highlight = Math.min(1, Math.max(0, (sum - 1.35) / 1.4));
                data[p] = Math.round(243 + (255 - 243) * highlight);
                data[p + 1] = Math.round(112 + (192 - 112) * highlight);
                data[p + 2] = Math.round(33 + (120 - 33) * highlight);
                data[p + 3] = Math.round(edgeAlpha * 245);
              }
            }

            gooOffCtx.putImageData(gooImg, 0, 0);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(
              gooOffscreen,
              originX - halfSpan,
              originY - halfSpan,
              gooWorldSpan,
              gooWorldSpan
            );
          }
        }
      } else if (styleId === 'aurora') {
        const rx = 50 + Math.sin(phase) * 14;
        const ry = 50 + Math.cos(phase * 0.85) * 14;
        if (secondaryRef.current) {
          secondaryRef.current.style.opacity = visible ? '1' : '0';
          secondaryRef.current.style.borderRadius = `${rx}% ${100 - rx}% ${ry}% ${100 - ry}% / ${ry}% ${rx}% ${100 - rx}% ${100 - ry}%`;
          secondaryRef.current.style.transform = `translate3d(${lagX}px, ${lagY}px, 0) translate(-50%, -50%) rotate(${(phase * 24).toFixed(1)}deg) scale(${pressed ? 0.82 : hovering ? 1.25 : 1})`;
        }
        if (primaryRef.current) {
          primaryRef.current.style.opacity = visible ? '1' : '0';
          primaryRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) rotate(${(phase * 45).toFixed(1)}deg) scale(${pressed ? 1.4 : hovering ? 1.25 : 1})`;
        }
      } else if (styleId === 'constellation') {
        if (primaryRef.current) {
          primaryRef.current.style.opacity = visible ? '1' : '0';
          primaryRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${pressed ? 1.4 : 1})`;
        }

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (canvas && ctx) {
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

          for (let i = webNodes.length - 1; i >= 0; i -= 1) {
            const n = webNodes[i];
            n.x += n.vx;
            n.y += n.vy;
            n.life -= 0.011;
            if (n.life <= 0) {
              webNodes.splice(i, 1);
            }
          }

          // Connect lines between nodes and to live pointer
          for (let i = 0; i < webNodes.length; i += 1) {
            const a = webNodes[i];
            if (visible) {
              const distCursor = Math.hypot(curX - a.x, curY - a.y);
              if (distCursor < 145) {
                const alpha = (1 - distCursor / 145) * a.life * 0.65;
                ctx.beginPath();
                ctx.moveTo(curX, curY);
                ctx.lineTo(a.x, a.y);
                ctx.strokeStyle = `rgba(243, 112, 33, ${alpha.toFixed(3)})`;
                ctx.lineWidth = 1.1;
                ctx.stroke();
              }
            }

            for (let j = i + 1; j < webNodes.length; j += 1) {
              const b = webNodes[j];
              const d = Math.hypot(a.x - b.x, a.y - b.y);
              if (d < 95) {
                const alpha = (1 - d / 95) * Math.min(a.life, b.life) * 0.42;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
              }
            }

            // Node dot
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(243, 112, 33, ${(a.life * 0.9).toFixed(2)})`;
            ctx.fill();
          }
        }
      } else if (styleId === 'magnetic') {
        if (primaryRef.current) {
          primaryRef.current.style.opacity = visible ? '1' : '0';
          primaryRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${pressed ? 0.75 : 1})`;
        }
        if (secondaryRef.current) {
          secondaryRef.current.style.opacity = visible ? '1' : '0';
          const ringScale = pressed ? 0.85 : hovering ? 1.55 : 1;
          secondaryRef.current.style.transform = `translate3d(${lagX}px, ${lagY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        }
      } else if (styleId === 'invert') {
        if (primaryRef.current) {
          primaryRef.current.style.opacity = visible ? '1' : '0';
          const discScale = pressed ? 0.8 : hovering ? 1.45 : 1;
          primaryRef.current.style.transform = `translate3d(${lagX}px, ${lagY}px, 0) translate(-50%, -50%) scale(${discScale})`;
        }
        if (secondaryRef.current) {
          secondaryRef.current.style.opacity = visible ? '1' : '0';
          secondaryRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
        }
      } else if (styleId === 'drone') {
        if (primaryRef.current) {
          primaryRef.current.style.opacity = visible ? '1' : '0';
          const dScale = pressed ? 0.9 : hovering ? 1.15 : 1;
          primaryRef.current.style.transform = `translate3d(${lagX}px, ${lagY}px, 0) translate(-50%, -50%) rotate(${(smoothTilt * 1.1).toFixed(2)}deg) scale(${dScale})`;
        }
        if (secondaryRef.current) {
          secondaryRef.current.style.opacity = visible ? '1' : '0';
          secondaryRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
        }
      } else if (styleId === 'trail') {
        if (primaryRef.current) {
          primaryRef.current.style.opacity = visible ? '1' : '0';
          primaryRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${pressed ? 1.35 : 1})`;
        }
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (canvas && ctx) {
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

          for (let i = trailPoints.length - 1; i >= 0; i -= 1) {
            trailPoints[i].life -= 0.045;
            if (trailPoints[i].life <= 0) trailPoints.splice(i, 1);
          }

          if (trailPoints.length > 1) {
            for (let i = 1; i < trailPoints.length; i += 1) {
              const p0 = trailPoints[i - 1];
              const p1 = trailPoints[i];
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.strokeStyle = `rgba(243, 112, 33, ${(p1.life * 0.72).toFixed(2)})`;
              ctx.lineWidth = Math.max(1.2, p1.life * 9);
              ctx.lineCap = 'round';
              ctx.lineJoin = 'round';
              ctx.stroke();
            }
          }

          for (let i = particles.length - 1; i >= 0; i -= 1) {
            const pt = particles[i];
            pt.x += pt.vx;
            pt.y += pt.vy;
            pt.vx *= 0.96;
            pt.vy *= 0.96;
            pt.life -= 0.032;
            if (pt.life <= 0) {
              particles.splice(i, 1);
              continue;
            }
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.size * pt.life, 0, Math.PI * 2);
            ctx.fillStyle = pt.color;
            ctx.globalAlpha = Math.max(0, pt.life);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isFinePointer, styleId]);

  const activeIndex = CURSOR_OPTIONS.findIndex((opt) => opt.id === styleId);
  const activeOption = CURSOR_OPTIONS[activeIndex] ?? CURSOR_OPTIONS[0];

  return (
    <>
      {/* Interactive Cursor Overlay Layer */}
      {isFinePointer && styleId !== 'off' && (
        <div
          className="pointer-events-none fixed inset-0 z-[45] overflow-hidden select-none"
          aria-hidden="true"
        >
          {/* STYLE 1: Frosted Hand Silhouette (Video Match) */}
          {styleId === 'hand' && (
            <>
              <div
                ref={secondaryRef}
                className="fixed left-0 top-0 h-[280px] w-[280px] rounded-full opacity-0 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 45%, transparent 72%)',
                  backdropFilter: 'blur(2px)',
                  WebkitBackdropFilter: 'blur(2px)',
                }}
              />
              <div
                ref={primaryRef}
                className="fixed left-0 top-0 w-[190px] h-[230px] opacity-0 will-change-transform"
              >
                <svg
                  viewBox="0 0 220 270"
                  className="h-full w-full drop-shadow-[0_0_18px_rgba(255,255,255,0.38)]"
                >
                  <path
                    fill="#0d0d0d"
                    stroke="rgba(255,255,255,0.24)"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    d="M84 252c-2-18-10-37-25-56L34 166c-8-10-6-21 2-25 8-4 17 0 24 9l18 22c3 4 7 2 6-3L64 80c-3-12 2-21 10-23 9-2 16 4 19 16l17 65c1 4 5 4 5-1l-4-91c-1-13 6-22 15-22 9 0 15 9 15 22l4 88c0 5 5 5 6 0l12-83c2-12 9-20 18-18 9 2 14 11 12 23l-12 84c-1 5 4 6 6 1l22-61c4-11 13-17 21-14 8 3 11 13 7 24l-26 78c-7 21-15 41-20 62l-4 17H84z"
                  />
                </svg>
              </div>
            </>
          )}

          {/* STYLE 2: Stone-in-Water 2D Wave Physics & Normal-Shaded Ripples */}
          {styleId === 'water' && (
            <>
              <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />
              <div
                ref={secondaryRef}
                className="fixed left-0 top-0 h-2.5 w-2.5 rounded-full border border-sky-200/90 bg-white/75 shadow-[0_0_12px_rgba(56,189,248,0.85)] opacity-0 will-change-transform"
              />
            </>
          )}

          {/* STYLE 3: Liquid Mercury Goo (2D Canvas Metaball Field) */}
          {styleId === 'goo' && (
            <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />
          )}

          {/* STYLE 4: Aurora Silk Spotlight & Star Reticle */}
          {styleId === 'aurora' && (
            <>
              <div
                ref={secondaryRef}
                className="fixed left-0 top-0 h-[155px] w-[155px] opacity-0 will-change-transform"
                style={{
                  background:
                    'conic-gradient(from 40deg, rgba(243,112,33,0.42), rgba(168,85,247,0.34), rgba(56,189,248,0.34), rgba(243,112,33,0.42))',
                  filter: 'blur(18px)',
                }}
              />
              <div
                ref={primaryRef}
                className="fixed left-0 top-0 flex h-7 w-7 items-center justify-center opacity-0 will-change-transform"
              >
                <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_0_10px_rgba(243,112,33,0.75)]">
                  <path
                    d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6Z"
                    fill="#F37021"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>
            </>
          )}

          {/* STYLE 5: Interactive Constellation Web */}
          {styleId === 'constellation' && (
            <>
              <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />
              <div
                ref={primaryRef}
                className="fixed left-0 top-0 h-3 w-3 rounded-full bg-[#F37021] ring-2 ring-white shadow-[0_0_16px_rgba(243,112,33,0.95)] opacity-0 will-change-transform"
              />
            </>
          )}

          {/* STYLE 6: Magnetic Editorial Ring + Smart Label */}
          {styleId === 'magnetic' && (
            <>
              <div
                ref={secondaryRef}
                className="fixed left-0 top-0 flex h-[48px] w-[48px] items-center justify-center rounded-full border border-[#F37021] bg-[#F37021]/[0.08] opacity-0 shadow-[0_0_26px_rgba(243,112,33,0.22)] transition-[background-color,border-color] duration-200 will-change-transform"
                style={{
                  backdropFilter: 'blur(2px)',
                  WebkitBackdropFilter: 'blur(2px)',
                }}
              >
                {hoverText && (
                  <span className="rounded-full bg-[#F37021] px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] text-white">
                    {hoverText}
                  </span>
                )}
              </div>
              <div
                ref={primaryRef}
                className="fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-[#F37021] ring-2 ring-white/80 opacity-0 will-change-transform"
              />
            </>
          )}

          {/* STYLE 7: Kinetic Ink & Spark Canvas Trail */}
          {styleId === 'trail' && (
            <>
              <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />
              <div
                ref={primaryRef}
                className="fixed left-0 top-0 h-3.5 w-3.5 rounded-full bg-[#F37021] shadow-[0_0_16px_rgba(243,112,33,0.9)] ring-2 ring-white opacity-0 will-change-transform"
              />
            </>
          )}

          {/* STYLE 8: Architectural Invert Prism Lens */}
          {styleId === 'invert' && (
            <>
              <div
                ref={primaryRef}
                className="fixed left-0 top-0 flex h-[74px] w-[74px] items-center justify-center rounded-full bg-white mix-blend-difference opacity-0 will-change-transform"
              >
                <span className="h-[1px] w-4 bg-black/70" />
                <span className="absolute h-4 w-[1px] bg-black/70" />
              </div>
              <div
                ref={secondaryRef}
                className={`fixed left-0 top-0 h-2 w-2 rounded-full opacity-0 transition-colors will-change-transform ${
                  isPressed ? 'bg-[#F37021]' : 'bg-white mix-blend-difference'
                }`}
              />
            </>
          )}

          {/* STYLE 9: Creative Drone Beacon */}
          {styleId === 'drone' && (
            <>
              <div
                ref={secondaryRef}
                className="fixed left-0 top-0 h-[150px] w-[150px] rounded-full opacity-0 will-change-transform"
                style={{
                  background: isHovering
                    ? 'radial-gradient(circle, rgba(243,112,33,0.28) 0%, rgba(243,112,33,0.06) 50%, transparent 72%)'
                    : 'radial-gradient(circle, rgba(243,112,33,0.16) 0%, transparent 65%)',
                }}
              />
              <div
                ref={primaryRef}
                className="fixed left-0 top-0 flex h-12 w-12 items-center justify-center opacity-0 will-change-transform"
              >
                <svg
                  viewBox="0 0 64 64"
                  className="h-full w-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]"
                >
                  <path
                    d="M14 18L50 46M50 18L14 46"
                    stroke="#1E1E1E"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="14" cy="18" r="7" fill="none" stroke="#F37021" strokeWidth="2.2" />
                  <circle cx="50" cy="18" r="7" fill="none" stroke="#F37021" strokeWidth="2.2" />
                  <circle cx="14" cy="46" r="7" fill="none" stroke="#F37021" strokeWidth="2.2" />
                  <circle cx="50" cy="46" r="7" fill="none" stroke="#F37021" strokeWidth="2.2" />
                  <rect
                    x="23"
                    y="23"
                    width="18"
                    height="18"
                    rx="6"
                    fill="#111111"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={isPressed ? 4.5 : 3.2}
                    fill="#F37021"
                  />
                </svg>
              </div>
            </>
          )}
        </div>
      )}

      {/* Client Cursor Style Switcher (Desktop & Tablet) */}
      {isFinePointer && (
        <div
          data-cursor-ui="true"
          className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2"
        >
          {pickerOpen && (
            <div
              role="dialog"
              aria-label="Choose mouse animation style"
              className="w-[330px] rounded-2xl border border-white/15 bg-[#121212]/95 p-3.5 text-white shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-2.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#F37021]" />
                  <span className="text-[12.5px] font-semibold tracking-wide">
                    9 Mouse Animation Styles
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPickerOpen(false)}
                  aria-label="Close style picker"
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[58vh] overflow-y-auto pr-1 space-y-1.5">
                {CURSOR_OPTIONS.map((opt, idx) => {
                  const selected = opt.id === styleId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectStyle(opt.id)}
                      className={`w-full rounded-xl px-3 py-2 text-left transition-all ${
                        selected
                          ? 'bg-[#F37021] text-white shadow-[0_6px_18px_rgba(243,112,33,0.35)]'
                          : 'bg-white/[0.04] text-white/90 hover:bg-white/[0.1]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-[12.5px] font-semibold">
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-full border border-white/40 shrink-0"
                            style={{ backgroundColor: opt.accent }}
                          />
                          <span>
                            {opt.id !== 'off' ? `${idx + 1}. ` : ''}
                            {opt.label}
                          </span>
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium shrink-0 ${
                            selected
                              ? 'bg-black/25 text-white'
                              : 'bg-white/10 text-white/70'
                          }`}
                        >
                          {opt.tag}
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 text-[11px] leading-snug ${
                          selected ? 'text-white/90' : 'text-white/60'
                        }`}
                      >
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Compact Pill with Quick Prev/Next Cycle Arrows */}
          <div className="inline-flex items-center rounded-full border border-white/20 bg-[#141414]/90 p-1 text-white shadow-[0_12px_30px_rgba(0,0,0,0.4)] backdrop-blur-md">
            <button
              type="button"
              onClick={() => cycleStyle(-1)}
              aria-label="Previous mouse style"
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/75 hover:bg-white/10 hover:text-white transition-colors"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setPickerOpen((prev) => !prev)}
              aria-expanded={pickerOpen}
              className="inline-flex items-center gap-2 px-2.5 py-1 text-[12px] font-medium hover:text-[#F37021] transition-colors"
            >
              <MousePointer2 className="h-3.5 w-3.5 text-[#F37021]" />
              <span>
                {activeOption.label}
                {activeOption.id !== 'off' ? ` (${activeIndex + 1}/9)` : ''}
              </span>
              <SlidersHorizontal className="h-3.5 w-3.5 text-white/65" />
            </button>

            <button
              type="button"
              onClick={() => cycleStyle(1)}
              aria-label="Next mouse style"
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/75 hover:bg-white/10 hover:text-white transition-colors"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
