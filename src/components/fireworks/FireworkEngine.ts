import {
  BurstZone,
  FIREWORK_PATTERNS,
  FireworkColorSpec,
  FireworkStyle,
  ROYAL_FIREWORK_COLORS,
} from "./FireworkPatterns";

interface TrailPoint {
  x: number;
  y: number;
}

interface PooledSpark {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  alpha: number;
  life: number;
  maxLife: number;
  decay: number;
  size: number;
  brightness: number;
  flickerPhase: number;
  flickerSpeed: number;
  hasCrackle: boolean;
  crackled: boolean;
  color: FireworkColorSpec;
  trail: TrailPoint[];
  trailIndex: number;
  trailCount: number;
  maxTrail: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  elapsed: number;
  maxFlightTime: number;
  style: FireworkStyle;
  color: FireworkColorSpec;
  secondaryColor: FireworkColorSpec;
  scale: number;
  trail: TrailPoint[];
}

interface ExplosionFlash {
  x: number;
  y: number;
  radius: number;
  life: number;
  maxLife: number;
  color: string;
}

interface PendingSecondBurst {
  x: number;
  y: number;
  delay: number;
  color: FireworkColorSpec;
  scale: number;
}

export interface LaunchRequest {
  style?: FireworkStyle;
  zone?: BurstZone;
  scale?: number;
  colorIndex?: number;
}

const SPARK_POOL_DESKTOP = 680;
const SPARK_POOL_MOBILE = 260;

/**
 * High-performance Canvas 2D fireworks simulation engine with delta-time physics,
 * spark object pooling, cached glow textures, curved tapered trails, and protected face zones.
 */
export class FireworkEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private isMobile = false;
  private isPaused = false;
  private isHeroZone = true;

  private sparkPool: PooledSpark[] = [];
  private poolCursor = 0;
  private rockets: Rocket[] = [];
  private flashes: ExplosionFlash[] = [];
  private delayedBursts: PendingSecondBurst[] = [];

  private glowSprite: HTMLCanvasElement | null = null;
  private animFrameId: number | null = null;
  private lastTime = 0;
  private timeoutIds: number[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      throw new Error("Could not initialize 2D canvas context for fireworks");
    }
    this.ctx = context;
    this.glowSprite = this.createCachedGlowSprite();
    this.resize();
    this.initSparkPool();
  }

  private createCachedGlowSprite(): HTMLCanvasElement | null {
    if (typeof document === "undefined") return null;
    const size = 64;
    const sprite = document.createElement("canvas");
    sprite.width = size;
    sprite.height = size;
    const sCtx = sprite.getContext("2d");
    if (!sCtx) return null;

    const half = size / 2;
    const grad = sCtx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, "rgba(255, 248, 220, 1)");
    grad.addColorStop(0.22, "rgba(253, 230, 138, 0.85)");
    grad.addColorStop(0.55, "rgba(212, 175, 55, 0.25)");
    grad.addColorStop(1, "rgba(212, 175, 55, 0)");
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, size, size);
    return sprite;
  }

  private initSparkPool() {
    const capacity = this.isMobile ? SPARK_POOL_MOBILE : SPARK_POOL_DESKTOP;
    if (this.sparkPool.length === capacity) return;

    this.sparkPool = [];
    for (let i = 0; i < capacity; i++) {
      const trail: TrailPoint[] = [];
      for (let t = 0; t < 18; t++) {
        trail.push({ x: 0, y: 0 });
      }
      this.sparkPool.push({
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        gravity: 90,
        drag: 0.96,
        alpha: 0,
        life: 0,
        maxLife: 1,
        decay: 0.45,
        size: 2,
        brightness: 1,
        flickerPhase: 0,
        flickerSpeed: 10,
        hasCrackle: false,
        crackled: false,
        color: ROYAL_FIREWORK_COLORS[0],
        trail,
        trailIndex: 0,
        trailCount: 0,
        maxTrail: 10,
      });
    }
    this.poolCursor = 0;
  }

  public resize() {
    if (typeof window === "undefined") return;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.isMobile = this.width < 768;

    const dpr = Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2);
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.initSparkPool();
  }

  public setPaused(paused: boolean) {
    this.isPaused = paused;
    if (!paused) {
      this.lastTime = performance.now();
    }
  }

  public setDarkBackdropMode(isDark: boolean) {
    this.isHeroZone = isDark;
  }

  public start() {
    if (this.animFrameId !== null) return;
    this.lastTime = performance.now();
    const tick = (now: number) => {
      this.animFrameId = requestAnimationFrame(tick);
      if (this.isPaused || document.hidden) {
        this.lastTime = now;
        return;
      }
      const dt = Math.min((now - this.lastTime) / 1000, 0.045);
      this.lastTime = now;
      this.update(dt);
      this.render();
    };
    this.animFrameId = requestAnimationFrame(tick);
  }

  public destroy() {
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    this.timeoutIds.forEach((id) => window.clearTimeout(id));
    this.timeoutIds = [];
    this.rockets = [];
    this.flashes = [];
    this.delayedBursts = [];
  }

  private scheduleTimeout(fn: () => void, ms: number) {
    const id = window.setTimeout(() => {
      this.timeoutIds = this.timeoutIds.filter((t) => t !== id);
      fn();
    }, ms);
    this.timeoutIds.push(id);
  }

  public launch(request: LaunchRequest = {}) {
    if (this.isPaused || document.hidden) return;
    // Limit simultaneous active rockets to protect 60fps
    if (this.rockets.length >= (this.isMobile ? 2 : 4)) return;

    const stylePool: FireworkStyle[] = [
      "willow",
      "chrysanthemum",
      "doubleBurst",
      "peony",
      "palm",
      "ring",
    ];
    const style =
      request.style ?? stylePool[Math.floor(Math.random() * stylePool.length)];
    const zone = request.zone ?? (Math.random() > 0.5 ? "left" : "right");
    const scale = request.scale ?? (0.78 + Math.random() * 0.36);

    const { startX, targetX, targetY } = this.pickTrajectory(zone);
    // Start near palace horizon at bottom of screen (behind palace silhouette)
    const startY = this.height * (0.86 + Math.random() * 0.1);
    const flightTime = 0.85 + Math.random() * 0.35; // 0.8 - 1.2s realistic ascent
    const rocketGravity = 260;

    // Solve vertical initial velocity so rocket crests cleanly near targetY at flightTime
    const distY = startY - targetY;
    const vy = -(distY / flightTime + 0.5 * rocketGravity * flightTime);
    const vx = (targetX - startX) / flightTime;

    const cIdx =
      request.colorIndex ?? Math.floor(Math.random() * ROYAL_FIREWORK_COLORS.length);
    const color = ROYAL_FIREWORK_COLORS[cIdx % ROYAL_FIREWORK_COLORS.length];
    const secondaryColor =
      ROYAL_FIREWORK_COLORS[(cIdx + 1) % ROYAL_FIREWORK_COLORS.length];

    this.rockets.push({
      x: startX,
      y: startY,
      vx,
      vy,
      targetY,
      elapsed: 0,
      maxFlightTime: flightTime,
      style,
      color,
      secondaryColor,
      scale,
      trail: [],
    });
  }

  public launchCoordinatedPair(
    styleLeft: FireworkStyle = "willow",
    styleRight: FireworkStyle = "chrysanthemum",
    scale = 1
  ) {
    this.launch({ style: styleLeft, zone: "left", scale, colorIndex: 0 });
    this.scheduleTimeout(() => {
      this.launch({ style: styleRight, zone: "right", scale, colorIndex: 3 });
    }, 180);
  }

  public launchFinale() {
    const sequence: { delay: number; req: LaunchRequest }[] = [
      { delay: 0, req: { style: "willow", zone: "left", scale: 1.05, colorIndex: 0 } },
      { delay: 220, req: { style: "chrysanthemum", zone: "right", scale: 1.05, colorIndex: 1 } },
      { delay: 750, req: { style: "doubleBurst", zone: "left", scale: 0.95, colorIndex: 3 } },
      { delay: 1050, req: { style: "willow", zone: "right", scale: 1.1, colorIndex: 0 } },
      { delay: 1650, req: { style: "chrysanthemum", zone: "upperSky", scale: 0.9, colorIndex: 2 } },
    ];
    sequence.forEach(({ delay, req }) => {
      this.scheduleTimeout(() => this.launch(req), delay);
    });
  }

  /**
   * Computes protected launch & detonation zones so fireworks illuminate sky corners
   * without blocking couple faces or center invitation copy.
   */
  private pickTrajectory(zone: BurstZone) {
    let targetX = this.width * 0.2;
    let targetY = this.height * 0.22;

    if (this.isMobile) {
      // On mobile screens, keep bursts tucked into extreme top sky corners
      // so center couple names and Jharokha portrait remain spotless
      if (zone === "left") {
        targetX = this.width * (0.08 + Math.random() * 0.14);
      } else if (zone === "right") {
        targetX = this.width * (0.78 + Math.random() * 0.14);
      } else {
        targetX =
          Math.random() > 0.5
            ? this.width * (0.08 + Math.random() * 0.14)
            : this.width * (0.78 + Math.random() * 0.14);
      }
      targetY = this.height * (0.08 + Math.random() * 0.11);
    } else {
      // On desktop, concentrate bursts in left/right sky margins and upper sky corners
      // keeping the left typography & right Jharokha portrait clear
      if (zone === "left") {
        targetX = this.width * (0.07 + Math.random() * 0.18);
        targetY = this.height * (0.14 + Math.random() * 0.24);
      } else if (zone === "right") {
        targetX = this.width * (0.81 + Math.random() * 0.13);
        targetY = this.height * (0.13 + Math.random() * 0.23);
      } else if (zone === "upperSky") {
        targetX = this.width * (0.28 + Math.random() * 0.22);
        targetY = this.height * (0.1 + Math.random() * 0.14);
      } else {
        const useLeft = Math.random() > 0.45;
        targetX = useLeft
          ? this.width * (0.08 + Math.random() * 0.2)
          : this.width * (0.8 + Math.random() * 0.14);
        targetY = this.height * (0.14 + Math.random() * 0.24);
      }
    }

    const startX = targetX + (Math.random() - 0.5) * 48;
    return { startX, targetX, targetY };
  }

  private allocateSpark(): PooledSpark {
    const len = this.sparkPool.length;
    for (let i = 0; i < len; i++) {
      const idx = (this.poolCursor + i) % len;
      if (!this.sparkPool[idx].active) {
        this.poolCursor = (idx + 1) % len;
        return this.sparkPool[idx];
      }
    }
    // Recycle oldest slot if pool saturated
    const recycled = this.sparkPool[this.poolCursor];
    this.poolCursor = (this.poolCursor + 1) % len;
    return recycled;
  }

  private spawnSpark(
    x: number,
    y: number,
    vx: number,
    vy: number,
    opts: {
      gravity: number;
      drag: number;
      maxLife: number;
      size: number;
      maxTrail: number;
      color: FireworkColorSpec;
      hasCrackle: boolean;
      brightness?: number;
    }
  ) {
    const s = this.allocateSpark();
    s.active = true;
    s.x = x;
    s.y = y;
    s.vx = vx;
    s.vy = vy;
    s.gravity = opts.gravity;
    s.drag = opts.drag;
    s.life = 0;
    s.maxLife = opts.maxLife;
    s.decay = 1 / opts.maxLife;
    s.alpha = 1;
    s.size = opts.size;
    s.brightness = opts.brightness ?? (0.82 + Math.random() * 0.25);
    s.flickerPhase = Math.random() * Math.PI * 2;
    s.flickerSpeed = 10 + Math.random() * 14;
    s.hasCrackle = opts.hasCrackle;
    s.crackled = false;
    s.color = opts.color;
    s.maxTrail = Math.min(opts.maxTrail, s.trail.length);
    s.trailIndex = 0;
    s.trailCount = 1;
    s.trail[0].x = x;
    s.trail[0].y = y;
  }

  private detonate(
    ex: number,
    ey: number,
    style: FireworkStyle,
    color: FireworkColorSpec,
    secondaryColor: FireworkColorSpec,
    scale: number
  ) {
    const preset = FIREWORK_PATTERNS[style];
    const baseCount = this.isMobile ? preset.mobileSparks : preset.desktopSparks;
    const sparkCount = Math.max(28, Math.round(baseCount * Math.min(scale, 1.15)));
    const distanceFactor = this.isMobile ? 0.62 : scale;

    // 80-120ms Initial Warm-White Explosion Glow Flash
    this.flashes.push({
      x: ex,
      y: ey,
      radius: (this.isMobile ? 55 : 95) * scale,
      life: 0,
      maxLife: 0.11,
      color: color.mid,
    });

    if (style === "ring") {
      // Uniform outer luminous ring + inner smaller champagne ring
      const outerCount = Math.round(sparkCount * 0.72);
      const ringSpeed = 235 * distanceFactor;
      for (let i = 0; i < outerCount; i++) {
        const angle = (i / outerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.04;
        const speed = ringSpeed * (0.94 + Math.random() * 0.12);
        this.spawnSpark(ex, ey, Math.cos(angle) * speed, Math.sin(angle) * speed, {
          gravity: preset.gravity,
          drag: preset.drag,
          maxLife: 1.8 + Math.random() * 0.6,
          size: preset.sizeMin + Math.random() * 0.8,
          maxTrail: this.isMobile ? 7 : preset.trailLength,
          color,
          hasCrackle: Math.random() < preset.sparkleChance,
        });
      }
      const innerCount = sparkCount - outerCount;
      for (let i = 0; i < innerCount; i++) {
        const angle = (i / innerCount) * Math.PI * 2;
        const speed = ringSpeed * 0.54;
        this.spawnSpark(ex, ey, Math.cos(angle) * speed, Math.sin(angle) * speed, {
          gravity: preset.gravity * 0.85,
          drag: preset.drag,
          maxLife: 1.5 + Math.random() * 0.4,
          size: 1.4,
          maxTrail: 6,
          color: secondaryColor,
          hasCrackle: false,
        });
      }
      return;
    }

    if (style === "palm") {
      const branches = this.isMobile ? 7 : 10;
      const perBranch = Math.floor(sparkCount / branches);
      for (let b = 0; b < branches; b++) {
        const branchAngle =
          (b / branches) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        const branchSpeed = (240 + Math.random() * 85) * distanceFactor;
        for (let k = 0; k < perBranch; k++) {
          const tFrac = 0.55 + (k / perBranch) * 0.5;
          const jitter = (Math.random() - 0.5) * 0.08;
          const speed = branchSpeed * tFrac;
          this.spawnSpark(
            ex,
            ey,
            Math.cos(branchAngle + jitter) * speed,
            Math.sin(branchAngle + jitter) * speed - 18,
            {
              gravity: preset.gravity,
              drag: preset.drag,
              maxLife: 2.0 + Math.random() * 0.8,
              size: k === perBranch - 1 ? 2.8 : 1.7 + Math.random() * 0.9,
              maxTrail: this.isMobile ? 9 : preset.trailLength,
              color: k % 3 === 0 ? secondaryColor : color,
              hasCrackle: Math.random() < preset.sparkleChance,
            }
          );
        }
      }
      return;
    }

    // Standard radial spherical burst (Willow, Chrysanthemum, Peony, DoubleBurst)
    for (let i = 0; i < sparkCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      // Spherical shell projection feel (more velocity variance)
      const radialFactor = Math.pow(Math.random(), 0.42);
      const speed =
        (preset.speedMin + radialFactor * (preset.speedMax - preset.speedMin)) *
        distanceFactor;
      const maxLife =
        style === "willow"
          ? 2.2 + Math.random() * 1.15 // 2.2 - 3.35s cascading willow waterfall
          : 1.65 + Math.random() * 0.95;

      this.spawnSpark(ex, ey, Math.cos(angle) * speed, Math.sin(angle) * speed, {
        gravity: preset.gravity,
        drag: preset.drag,
        maxLife,
        size: preset.sizeMin + Math.random() * (preset.sizeMax - preset.sizeMin),
        maxTrail: this.isMobile ? Math.min(9, preset.trailLength) : preset.trailLength,
        color: i % 5 === 0 ? secondaryColor : color,
        hasCrackle: Math.random() < preset.sparkleChance,
      });
    }

    if (style === "doubleBurst") {
      this.delayedBursts.push({
        x: ex + (Math.random() - 0.5) * 24,
        y: ey + (Math.random() - 0.5) * 18,
        delay: 0.24,
        color: secondaryColor,
        scale: scale * 0.65,
      });
    }
  }

  private update(dt: number) {
    // 1. Delayed Double Bursts
    for (let i = this.delayedBursts.length - 1; i >= 0; i--) {
      const b = this.delayedBursts[i];
      b.delay -= dt;
      if (b.delay <= 0) {
        this.detonate(b.x, b.y, "peony", b.color, ROYAL_FIREWORK_COLORS[0], b.scale);
        this.delayedBursts.splice(i, 1);
      }
    }

    // 2. Flashes
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const f = this.flashes[i];
      f.life += dt;
      if (f.life >= f.maxLife) {
        this.flashes.splice(i, 1);
      }
    }

    // 3. Ascending Rockets
    const rocketGravity = 260;
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 14) r.trail.shift();

      r.elapsed += dt;
      r.x += r.vx * dt;
      r.y += r.vy * dt;
      r.vy += rocketGravity * dt;

      // Drop tiny glowing ember flakes from ascending mortar tail
      if (Math.random() > 0.35) {
        this.spawnSpark(
          r.x + (Math.random() - 0.5) * 3,
          r.y + 4,
          (Math.random() - 0.5) * 18,
          25 + Math.random() * 25,
          {
            gravity: 110,
            drag: 0.94,
            maxLife: 0.35 + Math.random() * 0.2,
            size: 1.2,
            maxTrail: 3,
            color: r.color,
            hasCrackle: false,
            brightness: 0.7,
          }
        );
      }

      if (r.elapsed >= r.maxFlightTime || r.vy >= -28 || r.y <= r.targetY) {
        this.detonate(r.x, r.y, r.style, r.color, r.secondaryColor, r.scale);
        this.rockets.splice(i, 1);
      }
    }

    // 4. Pooled Sparks Physics
    const dragStep = Math.pow(0.96, dt * 60);
    for (let i = 0; i < this.sparkPool.length; i++) {
      const s = this.sparkPool[i];
      if (!s.active) continue;

      s.life += dt;
      if (s.life >= s.maxLife) {
        s.active = false;
        continue;
      }

      // Frame-rate-independent velocity damping & natural gravity droop
      const frameDrag = s.drag === 0.96 ? dragStep : Math.pow(s.drag, dt * 60);
      s.vx *= frameDrag;
      s.vy = s.vy * frameDrag + s.gravity * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;

      // Record position ring buffer for continuous curved trail
      s.trailIndex = (s.trailIndex + 1) % s.maxTrail;
      s.trail[s.trailIndex].x = s.x;
      s.trail[s.trailIndex].y = s.y;
      if (s.trailCount < s.maxTrail) s.trailCount++;

      // Smooth fade curve over lifetime (rapid brightness peak, graceful fadeout tail)
      const normLife = s.life / s.maxLife;
      s.alpha = normLife < 0.15 ? 1 : Math.pow(1 - (normLife - 0.15) / 0.85, 1.45);

      // Subtle end-of-life secondary crackle sparkles
      if (s.hasCrackle && !s.crackled && normLife > 0.62 && normLife < 0.72) {
        s.crackled = true;
        for (let c = 0; c < 2; c++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 25 + Math.random() * 35;
          this.spawnSpark(s.x, s.y, Math.cos(ang) * spd, Math.sin(ang) * spd, {
            gravity: 85,
            drag: 0.92,
            maxLife: 0.35 + Math.random() * 0.25,
            size: 1.15,
            maxTrail: 3,
            color: ROYAL_FIREWORK_COLORS[0],
            hasCrackle: false,
            brightness: 0.9,
          });
        }
      }
    }
  }

  private render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const prevComposite = ctx.globalCompositeOperation;
    // Additive optical bloom for warm-white/gold streaks over dark royal backgrounds
    ctx.globalCompositeOperation = this.isHeroZone ? "lighter" : "source-over";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // 1. Central Detonation Flashes
    for (let i = 0; i < this.flashes.length; i++) {
      const f = this.flashes[i];
      const frac = 1 - f.life / f.maxLife;
      const alpha = frac * (this.isHeroZone ? 0.55 : 0.25);
      const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
      grad.addColorStop(0, `rgba(255, 248, 220, ${alpha})`);
      grad.addColorStop(0.35, `rgba(253, 230, 138, ${alpha * 0.55})`);
      grad.addColorStop(1, "rgba(212, 175, 55, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Ascending Rockets & Flickering Narrow Golden Trails
    for (let i = 0; i < this.rockets.length; i++) {
      const r = this.rockets[i];
      const trailLen = r.trail.length;
      if (trailLen > 1) {
        for (let t = 0; t < trailLen - 1; t++) {
          const p0 = r.trail[t];
          const p1 = r.trail[t + 1];
          const progress = (t + 1) / trailLen;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = progress > 0.65 ? r.color.core : r.color.mid;
          ctx.globalAlpha = progress * 0.82;
          ctx.lineWidth = Math.max(0.8, progress * 2.4);
          ctx.stroke();
        }
      }

      // Luminous climbing head
      if (this.glowSprite) {
        ctx.globalAlpha = 0.9;
        ctx.drawImage(this.glowSprite, r.x - 10, r.y - 10, 20, 20);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#FFF8DC";
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Expanding & Falling Sparks with Tapered Glowing Trails
    const normGlobalAlpha = this.isHeroZone ? 1 : 0.62;
    for (let i = 0; i < this.sparkPool.length; i++) {
      const s = this.sparkPool[i];
      if (!s.active || s.alpha <= 0.015) continue;

      const flicker =
        0.82 + 0.18 * Math.sin(s.life * s.flickerSpeed + s.flickerPhase);
      const headAlpha = Math.min(1, s.alpha * s.brightness * flicker * normGlobalAlpha);

      // Tapered connected trail from oldest point to spark head
      if (s.trailCount >= 2) {
        const startSlot = (s.trailIndex - s.trailCount + 1 + s.maxTrail) % s.maxTrail;
        for (let t = 0; t < s.trailCount - 1; t++) {
          const idx0 = (startSlot + t) % s.maxTrail;
          const idx1 = (startSlot + t + 1) % s.maxTrail;
          const p0 = s.trail[idx0];
          const p1 = s.trail[idx1];
          const segFrac = (t + 1) / (s.trailCount - 1);

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = segFrac > 0.65 ? s.color.mid : s.color.tail;
          ctx.globalAlpha = headAlpha * Math.pow(segFrac, 1.45) * 0.82;
          ctx.lineWidth = Math.max(0.5, s.size * segFrac * 1.15);
          ctx.stroke();
        }
      }

      // Outer cached optical bloom halo (replaces expensive shadowBlur)
      if (this.glowSprite && headAlpha > 0.14) {
        const glowSize = s.size * 5.2;
        ctx.globalAlpha = headAlpha * 0.55;
        ctx.drawImage(
          this.glowSprite,
          s.x - glowSize / 2,
          s.y - glowSize / 2,
          glowSize,
          glowSize
        );
      }

      // Warm-white luminous spark tip
      ctx.globalAlpha = headAlpha;
      ctx.fillStyle = s.color.core;
      ctx.beginPath();
      ctx.arc(s.x, s.y, Math.max(0.85, s.size * 0.68), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = prevComposite;
  }
}
