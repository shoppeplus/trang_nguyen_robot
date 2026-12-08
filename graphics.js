// =========================================================================
// ĐỒ HỌA SVG ROBOT & SIÊU XE ĐUA + HIỆU ỨNG HẠT NITRO / PHÁO HOA (CANVAS)
// =========================================================================

window.Graphics = (function () {
  function createRoboCarSVG(car, isRival = false) {
    const primary = isRival ? '#475569' : car.primary;
    const secondary = isRival ? '#1e293b' : car.secondary;
    const accent = isRival ? '#f43f5e' : car.accent;
    const visor = isRival ? '#fb7185' : car.visor;

    return `
      <svg viewBox="0 0 220 95" xmlns="http://www.w3.org/2000/svg" class="robo-car-svg">
        <!-- Giant Nitro Flame (visible during turbo boost) -->
        <g class="exhaust-flame nitro-flame-extra">
          <path d="M 32 52 L -28 42 L -10 54 L -34 62 L 32 66 Z" fill="#38bdf8" opacity="0.92"/>
          <path d="M 34 55 L -12 50 L -2 58 L -18 63 L 34 64 Z" fill="#fde047"/>
        </g>

        <!-- Normal Exhaust Flame -->
        <g class="exhaust-flame">
          <path d="M 34 54 L 4 50 L 14 58 L 2 64 L 34 64 Z" fill="#ff6b00"/>
          <path d="M 34 56 L 14 55 L 20 59 L 13 62 L 34 62 Z" fill="#fef08a"/>
        </g>

        <!-- Car Chassis (animated idle bounce) -->
        <g class="car-body-bounce">
          <!-- Shadow -->
          <ellipse cx="118" cy="84" rx="76" ry="7" fill="rgba(0,0,0,0.35)"/>

          <!-- Rear Spoiler Wing -->
          <path d="M 36 46 L 26 24 L 46 24 L 52 46 Z" fill="${secondary}"/>
          <rect x="20" y="20" width="32" height="7" rx="3" fill="${accent}"/>

          <!-- Main Aerodynamic Body -->
          <path d="M 35 64 L 40 44 L 78 38 L 116 22 L 154 24 L 182 42 L 204 52 C 210 55 210 64 202 67 L 38 68 Z"
                fill="${primary}" stroke="#0f172a" stroke-width="2.5"/>

          <!-- Lower Armored Skirt -->
          <path d="M 36 62 L 204 61 L 200 70 L 38 70 Z" fill="${secondary}"/>

          <!-- Racing Stripe -->
          <path d="M 48 53 L 188 53 L 176 46 L 56 46 Z" fill="${accent}"/>

          <!-- Cockpit Canopy + Mini Robot Driver -->
          <path d="M 88 40 L 116 25 L 148 27 L 166 42 Z" fill="#0f172a" stroke="${visor}" stroke-width="2"/>
          <!-- Mini Robot Head inside cockpit -->
          <rect x="115" y="28" width="22" height="14" rx="5" fill="#e2e8f0"/>
          <rect x="122" y="32" width="13" height="6" rx="3" fill="${visor}"/>
          <circle cx="129" cy="35" r="1.5" fill="#ffffff"/>

          <!-- Headlight Beam -->
          <path d="M 196 52 L 218 46 L 218 62 L 196 59 Z" fill="#fef08a" opacity="0.55"/>
          <ellipse cx="198" cy="55" rx="5" ry="3.5" fill="#ffffff"/>

          <!-- Robo Number Plate -->
          <rect x="70" y="48" width="22" height="12" rx="3" fill="#ffffff" opacity="0.92"/>
          <text x="81" y="57.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a" font-family="sans-serif">
            ${isRival ? 'BOT' : '04'}
          </text>
        </g>

        <!-- Rear Wheel -->
        <g class="wheel-spin">
          <circle cx="68" cy="68" r="17" fill="#0f172a" stroke="#334155" stroke-width="2"/>
          <circle cx="68" cy="68" r="10" fill="#cbd5e1"/>
          <circle cx="68" cy="68" r="4.5" fill="${accent}"/>
          <line x1="68" y1="58" x2="68" y2="78" stroke="#0f172a" stroke-width="2.5"/>
          <line x1="58" y1="68" x2="78" y2="68" stroke="#0f172a" stroke-width="2.5"/>
        </g>

        <!-- Front Wheel -->
        <g class="wheel-spin">
          <circle cx="164" cy="68" r="17" fill="#0f172a" stroke="#334155" stroke-width="2"/>
          <circle cx="164" cy="68" r="10" fill="#cbd5e1"/>
          <circle cx="164" cy="68" r="4.5" fill="${accent}"/>
          <line x1="164" y1="58" x2="164" y2="78" stroke="#0f172a" stroke-width="2.5"/>
          <line x1="154" y1="68" x2="174" y2="68" stroke="#0f172a" stroke-width="2.5"/>
        </g>
      </svg>
    `;
  }

  function createRobotSVG(mood = 'idle', car = null) {
    const primary = car ? car.primary : '#2563eb';
    const accent = car ? car.accent : '#facc15';
    const visorColor = car ? car.visor : '#38bdf8';

    let faceMarkup = '';
    if (mood === 'happy' || mood === 'victory') {
      faceMarkup = `
        <path d="M 52 57 Q 58 49 64 57" fill="none" stroke="${visorColor}" stroke-width="4" stroke-linecap="round"/>
        <path d="M 76 57 Q 82 49 88 57" fill="none" stroke="${visorColor}" stroke-width="4" stroke-linecap="round"/>
        <path d="M 60 66 Q 70 76 80 66" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
      `;
    } else if (mood === 'oops') {
      faceMarkup = `
        <circle cx="58" cy="56" r="5" fill="none" stroke="#fbbf24" stroke-width="3"/>
        <circle cx="82" cy="56" r="7" fill="none" stroke="#fbbf24" stroke-width="3"/>
        <path d="M 62 69 Q 70 64 78 69" fill="none" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
      `;
    } else {
      faceMarkup = `
        <circle cx="58" cy="56" r="5.5" fill="${visorColor}"/>
        <circle cx="56" cy="54" r="2" fill="#ffffff"/>
        <circle cx="82" cy="56" r="5.5" fill="${visorColor}"/>
        <circle cx="80" cy="54" r="2" fill="#ffffff"/>
        <path d="M 62 67 Q 70 73 78 67" fill="none" stroke="${visorColor}" stroke-width="3" stroke-linecap="round"/>
      `;
    }

    const leftArmTransform = mood === 'happy' || mood === 'victory' ? 'rotate(-42 36 92)' : 'rotate(12 36 92)';
    const rightArmTransform = mood === 'happy' || mood === 'victory' ? 'rotate(42 104 92)' : 'rotate(-12 104 92)';

    return `
      <svg viewBox="0 0 140 145" xmlns="http://www.w3.org/2000/svg" class="robot-svg">
        <g class="robot-float">
          <!-- Jetpack Hover Glow -->
          <ellipse cx="70" cy="134" rx="22" ry="6" fill="rgba(56, 189, 248, 0.35)"/>
          <path d="M 58 118 L 70 134 L 82 118 Z" fill="#38bdf8" opacity="0.75" class="exhaust-flame"/>

          <!-- Antenna -->
          <line x1="70" y1="28" x2="70" y2="12" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
          <circle cx="70" cy="10" r="6" fill="${accent}" class="robot-antenna-glow"/>

          <!-- Ears / Headphones -->
          <rect x="26" y="46" width="10" height="24" rx="5" fill="${accent}"/>
          <rect x="104" y="46" width="10" height="24" rx="5" fill="${accent}"/>

          <!-- Robot Head -->
          <rect x="34" y="28" width="72" height="54" rx="18" fill="${primary}" stroke="#0f172a" stroke-width="3"/>
          <!-- Helmet Crest -->
          <path d="M 60 28 L 70 20 L 80 28 Z" fill="${accent}"/>

          <!-- LED Visor Screen -->
          <rect x="42" y="40" width="56" height="36" rx="11" fill="#0f172a"/>
          ${faceMarkup}

          <!-- Neck -->
          <rect x="61" y="81" width="18" height="8" rx="3" fill="#64748b"/>

          <!-- Left Arm -->
          <g transform="${leftArmTransform}">
            <rect x="22" y="88" width="16" height="30" rx="8" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5"/>
            <circle cx="30" cy="118" r="6" fill="${accent}" stroke="#0f172a" stroke-width="2"/>
          </g>

          <!-- Right Arm -->
          <g transform="${rightArmTransform}">
            <rect x="102" y="88" width="16" height="30" rx="8" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5"/>
            <circle cx="110" cy="118" r="6" fill="${accent}" stroke="#0f172a" stroke-width="2"/>
          </g>

          <!-- Torso -->
          <rect x="40" y="87" width="60" height="36" rx="13" fill="${primary}" stroke="#0f172a" stroke-width="3"/>
          <!-- Chest Energy Core -->
          <circle cx="70" cy="105" r="10" fill="#0f172a"/>
          <circle cx="70" cy="105" r="6" fill="${visorColor}"/>
          <text x="70" y="108.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0f172a" font-family="sans-serif">4</text>
        </g>
      </svg>
    `;
  }

  // ==================== PARTICLE FX ENGINE (CANVAS) ====================
  const canvas = document.getElementById('fx-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function tickParticles() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      if (p.shape === 'rect') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        p.angle += p.spin;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      animId = requestAnimationFrame(tickParticles);
    } else {
      animId = null;
    }
  }

  function spawnParticles(list) {
    particles.push(...list);
    if (!animId) {
      animId = requestAnimationFrame(tickParticles);
    }
  }

  function burstNitro(x, y) {
    const colors = ['#ff6b00', '#facc15', '#38bdf8', '#ffffff'];
    const batch = [];
    for (let i = 0; i < 28; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 6.5;
      batch.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        gravity: 0.14,
        size: 3 + Math.random() * 4.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.022 + Math.random() * 0.02,
        shape: 'circle',
        angle: 0,
        spin: 0
      });
    }
    spawnParticles(batch);
  }

  function launchFireworks() {
    const colors = ['#ff6b00', '#facc15', '#10b981', '#3b82f6', '#ec4899', '#a855f7'];
    for (let burst = 0; burst < 3; burst++) {
      setTimeout(() => {
        const cx = window.innerWidth * (0.25 + Math.random() * 0.5);
        const cy = window.innerHeight * (0.2 + Math.random() * 0.3);
        const batch = [];
        for (let i = 0; i < 45; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 2 + Math.random() * 7;
          batch.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 2,
            gravity: 0.12,
            size: 5 + Math.random() * 6,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 1,
            decay: 0.012 + Math.random() * 0.012,
            shape: 'rect',
            angle: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 0.25
          });
        }
        spawnParticles(batch);
      }, burst * 320);
    }
  }

  return {
    createRoboCarSVG,
    createRobotSVG,
    burstNitro,
    launchFireworks
  };
})();
