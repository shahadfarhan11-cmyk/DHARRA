/* =========================================================
   DHARRA | ذَرّة — وانشرح
   Interactive Particle Background (Enhanced)
   Features:
   - Floating particles & molecular connections
   - Smooth resize without resetting existing particles
   - Mouse & touch interaction + subtle ripple rings
   - External configuration hook for themes / study modes
   - Visibility & reduced-motion optimization
   ========================================================= */

(function () {
  'use strict';

  const canvas = document.getElementById('particleCanvas');
  if (!canvas) {
    console.warn('DHARRA: particleCanvas was not found.');
    return;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const CONFIG = {
    particleCount: 65,
    connectionDistance: 145,
    mouseRadius: 170,
    baseSpeed: 0.35,
    maxSpeed: 0.8,
    particleMinSize: 1.2,
    particleMaxSize: 2.8,
    maxEffects: 8,
    fpsCapMs: 30,
    colors: [
      'rgba(121, 80, 168,',
      'rgba(231, 125, 169,',
      'rgba(169, 138, 203,',
      'rgba(245, 194, 216,'
    ]
  };

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let width = 0;
  let height = 0;
  let particles = [];
  let animationId = null;
  let isRunning = false;
  let lastFrame = 0;
  let resizeTimer = null;

  const pointer = {
    x: null,
    y: null,
    active: false
  };

  const effects = [];

  /* =========================
     HELPERS
     ========================= */

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  function getTargetParticleCount() {
    const area = width * height;
    const calculatedCount = Math.floor(area / 15000);
    return Math.min(Math.max(calculatedCount, 25), CONFIG.particleCount);
  }

  /* =========================
     PARTICLE CREATION & SYNC
     ========================= */

  function createParticle() {
    const angle = random(0, Math.PI * 2);
    const speed = random(0.15, CONFIG.baseSpeed);

    return {
      x: random(0, width),
      y: random(0, height),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: random(CONFIG.particleMinSize, CONFIG.particleMaxSize),
      color: CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)],
      opacity: random(0.25, 0.7),
      phase: random(0, Math.PI * 2),
      pulseSpeed: random(0.008, 0.025)
    };
  }

  function syncParticles(resetAll = false) {
    const targetCount = getTargetParticleCount();

    if (resetAll || particles.length === 0) {
      particles = Array.from({ length: targetCount }, createParticle);
      return;
    }

    if (particles.length < targetCount) {
      const toAdd = targetCount - particles.length;
      for (let i = 0; i < toAdd; i++) {
        particles.push(createParticle());
      }
    } else if (particles.length > targetCount) {
      particles.length = targetCount;
    }

    particles.forEach((p) => {
      p.x = Math.min(Math.max(p.x, -10), width + 10);
      p.y = Math.min(Math.max(p.y, -10), height + 10);
    });
  }

  /* =========================
     CANVAS SETUP
     ========================= */

  function resizeCanvas(resetParticles = false) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    syncParticles(resetParticles);

    if (reducedMotion.matches || !isRunning) {
      drawStaticFrame();
    }
  }

  function handleDebouncedResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeCanvas(false);
    }, 100);
  }

  /* =========================
     PARTICLE MOVEMENT
     ========================= */

  function updateParticle(particle) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.phase += particle.pulseSpeed;

    if (particle.x < -10) particle.x = width + 10;
    else if (particle.x > width + 10) particle.x = -10;

    if (particle.y < -10) particle.y = height + 10;
    else if (particle.y > height + 10) particle.y = -10;

    if (pointer.active && pointer.x !== null && pointer.y !== null) {
      const dx = particle.x - pointer.x;
      const dy = particle.y - pointer.y;
      const distance = Math.hypot(dx, dy);

      if (distance > 0 && distance < CONFIG.mouseRadius) {
        const force = (CONFIG.mouseRadius - distance) / CONFIG.mouseRadius;
        particle.vx += (dx / distance) * force * 0.03;
        particle.vy += (dy / distance) * force * 0.03;
      }
    }

    const speed = Math.hypot(particle.vx, particle.vy);
    if (speed > CONFIG.maxSpeed) {
      particle.vx = (particle.vx / speed) * CONFIG.maxSpeed;
      particle.vy = (particle.vy / speed) * CONFIG.maxSpeed;
    }

    particle.vx *= 0.999;
    particle.vy *= 0.999;
  }

  /* =========================
     DRAWING
     ========================= */

  function drawParticle(particle) {
    const pulse = Math.sin(particle.phase) * 0.15 + 0.85;
    const radius = particle.size * pulse;

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = particle.color + particle.opacity + ')';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, radius * 2.5, 0, Math.PI * 2);
    ctx.fillStyle = particle.color + '0.06)';
    ctx.fill();
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      const first = particles[i];

      for (let j = i + 1; j < particles.length; j++) {
        const second = particles[j];
        const distance = Math.hypot(first.x - second.x, first.y - second.y);

        if (distance < CONFIG.connectionDistance) {
          const opacity = (1 - distance / CONFIG.connectionDistance) * 0.22;

          ctx.beginPath();
          ctx.moveTo(first.x, first.y);
          ctx.lineTo(second.x, second.y);
          ctx.strokeStyle = `rgba(139, 103, 177, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function drawPointerConnections() {
    if (!pointer.active || pointer.x === null || pointer.y === null) return;

    for (let i = 0; i < particles.length; i++) {
      const particle = particles[i];
      const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);

      if (distance < CONFIG.mouseRadius) {
        const opacity = (1 - distance / CONFIG.mouseRadius) * 0.3;

        ctx.beginPath();
        ctx.moveTo(pointer.x, pointer.y);
        ctx.lineTo(particle.x, particle.y);
        ctx.strokeStyle = `rgba(231, 125, 169, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  function createRing(x, y) {
    if (reducedMotion.matches) return;

    effects.push({
      x,
      y,
      radius: 3,
      opacity: 0.45,
      speed: 2.2
    });

    if (effects.length > CONFIG.maxEffects) {
      effects.shift();
    }
  }

  function drawEffects() {
    for (let i = effects.length - 1; i >= 0; i--) {
      const effect = effects[i];
      effect.radius += effect.speed;
      effect.opacity -= 0.009;

      if (effect.opacity <= 0) {
        effects.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(effect.x, effect.y, effect.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(231, 125, 169, ${effect.opacity})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  function drawStaticFrame() {
    ctx.clearRect(0, 0, width, height);
    drawConnections();
    particles.forEach(drawParticle);
  }

  /* =========================
     ANIMATION LOOP
     ========================= */

  function render(timestamp) {
    if (!isRunning) return;

    if (timestamp - lastFrame < CONFIG.fpsCapMs) {
      animationId = requestAnimationFrame(render);
      return;
    }

    lastFrame = timestamp;

    ctx.clearRect(0, 0, width, height);

    particles.forEach(updateParticle);
    drawConnections();
    drawPointerConnections();
    particles.forEach(drawParticle);
    drawEffects();

    animationId = requestAnimationFrame(render);
  }

  function startAnimation() {
    if (isRunning || reducedMotion.matches) return;
    isRunning = true;
    lastFrame = 0;
    animationId = requestAnimationFrame(render);
  }

  function stopAnimation() {
    isRunning = false;
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  /* =========================
     POINTER & LIFECYCLE EVENTS
     ========================= */

  function updatePointer(x, y) {
    pointer.x = x;
    pointer.y = y;
    pointer.active = true;
  }

  window.addEventListener(
    'mousemove',
    (event) => updatePointer(event.clientX, event.clientY),
    { passive: true }
  );

  window.addEventListener('mouseleave', () => {
    pointer.active = false;
  });

  canvas.addEventListener(
    'touchstart',
    (event) => {
      const touch = event.touches[0];
      if (touch) {
        updatePointer(touch.clientX, touch.clientY);
        createRing(touch.clientX, touch.clientY);
      }
    },
    { passive: true }
  );

  canvas.addEventListener(
    'touchmove',
    (event) => {
      const touch = event.touches[0];
      if (touch) updatePointer(touch.clientX, touch.clientY);
    },
    { passive: true }
  );

  canvas.addEventListener(
    'touchend',
    () => {
      pointer.active = false;
    },
    { passive: true }
  );

  canvas.addEventListener('click', (event) => {
    createRing(event.clientX, event.clientY);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAnimation();
    } else if (!reducedMotion.matches) {
      startAnimation();
    }
  });

  window.addEventListener('resize', handleDebouncedResize, { passive: true });

  resizeCanvas(true);

  if (reducedMotion.matches) {
    drawStaticFrame();
  } else {
    startAnimation();
  }

  reducedMotion.addEventListener?.('change', (event) => {
    if (event.matches) {
      stopAnimation();
      drawStaticFrame();
    } else if (!document.hidden) {
      startAnimation();
    }
  });

  window.DHARRA_BACKGROUND = {
    start: startAnimation,
    stop: stopAnimation,
    resize: () => resizeCanvas(true),
    setColors(newColors) {
      if (Array.isArray(newColors) && newColors.length > 0) {
        CONFIG.colors = newColors;
        particles.forEach((p, idx) => {
          p.color = CONFIG.colors[idx % CONFIG.colors.length];
        });
        if (reducedMotion.matches || !isRunning) drawStaticFrame();
      }
    }
  };
})();
