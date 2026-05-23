/* ========================================================
   SOAP'S REDEMPTION - GRITTY REALISTIC TACTICAL GAME ENGINE
   ======================================================== */

// --- PRESERVED ORIGINAL VARIABLES (WITH SYNTAX & TYPO FIXES) ---
const playerName = "Soap";
let totalKills = 0; // Start at 0 for the gameplay session, accumulating kills
let totalDeaths = 0; // Start at 0, increments on Gulag entry
let isLive = true; // Controls match status

const calculateKDA = (kills, deaths) => {
  if (deaths === 0) {
    return kills.toFixed(2);
  } else {
    return (kills / deaths).toFixed(2);
  }
};

const playerLoadout = ["M4", "Semtex", "Stim"];

// Original match report object for console logging and telemetry
const getMatchReport = () => {
  return {
    player: playerName,
    kda: calculateKDA(totalKills, totalDeaths),
    primaryWeapon: playerLoadout,
    status: isLive ? "In Combat" : "Gulag",
  };
};

console.log("Tactical mainframe initialized:", getMatchReport());

// --- SOUND SYNTHESIZER (WEB AUDIO API) ---
class SoundSynth {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.enabled = true;
      console.log("SFX Synthesizer activated successfully.");
    } catch (e) {
      console.warn("Web Audio API not supported in this browser:", e);
    }
  }

  playShoot() {
    if (!this.enabled || !this.ctx) return;

    const bufferSize = this.ctx.sampleRate * 0.12;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(600, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(
      80,
      this.ctx.currentTime + 0.1,
    );

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.12);

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(120, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.08);

    const oscGain = this.ctx.createGain();
    oscGain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    oscGain.gain.exponentialRampToValueAtTime(
      0.01,
      this.ctx.currentTime + 0.08,
    );

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.connect(oscGain);
    oscGain.connect(this.ctx.destination);

    noise.start();
    osc.start();
    noise.stop(this.ctx.currentTime + 0.12);
    osc.stop(this.ctx.currentTime + 0.08);
  }

  playExplode() {
    if (!this.enabled || !this.ctx) return;

    const bufferSize = this.ctx.sampleRate * 0.8;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(400, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(
      20,
      this.ctx.currentTime + 0.6,
    );

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.8, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.8);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start();
    noise.stop(this.ctx.currentTime + 0.8);
  }

  playStim() {
    if (!this.enabled || !this.ctx) return;

    const osc = this.ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      1400,
      this.ctx.currentTime + 0.35,
    );

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, this.ctx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.4);
  }

  playDamage() {
    if (!this.enabled || !this.ctx) return;

    const osc = this.ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(100, this.ctx.currentTime);
    osc.frequency.setValueAtTime(70, this.ctx.currentTime + 0.05);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  playAlert() {
    if (!this.enabled || !this.ctx) return;

    const playBeep = (freq, delay, duration) => {
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        this.ctx.currentTime + delay + duration,
      );

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    };

    playBeep(988, 0, 0.12);
    playBeep(1318, 0.12, 0.2);
  }

  playClick() {
    if (!this.enabled || !this.ctx) return;

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1000, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  playEmpty() {
    if (!this.enabled || !this.ctx) return;

    const osc = this.ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1200, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.04);
  }

  // Comms Squelch radio receiver click sound synthesizer
  playRadioStatic() {
    if (!this.enabled || !this.ctx) return;

    // Burst of high-frequency bandpassed white noise mixed with an 800Hz beep tone
    const bufferSize = this.ctx.sampleRate * 0.06;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(1200, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.06);

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);

    const oscGain = this.ctx.createGain();
    oscGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    oscGain.gain.exponentialRampToValueAtTime(
      0.001,
      this.ctx.currentTime + 0.04,
    );

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.connect(oscGain);
    oscGain.connect(this.ctx.destination);

    noise.start();
    osc.start();
    noise.stop(this.ctx.currentTime + 0.06);
    osc.stop(this.ctx.currentTime + 0.04);
  }
}

const sfx = new SoundSynth();

// --- STORY CAMPAIGN DIALOGUE SYSTEM ---
const commsDatabase = {
  stage1Start: {
    speaker: "price",
    name: "[ CAPT. PRICE ]",
    text: "Soap, this is Price. Ultranationalists have breached our outer gate! Hold the yard while we prep the chopper.",
  },
  stage2Start: {
    speaker: "ghost",
    name: "[ GHOST ]",
    text: "Soap! Watch your six. We've got runner scouts trying to flank you. They're fast, do not let them close the gap!",
  },
  stage3Start: {
    speaker: "price",
    name: "[ CAPT. PRICE ]",
    text: "Heads up, Soap! Target indicators showing heavy armor! Juggernaut on the field. Strip that plating with your Semtex!",
  },
  stage4Start: {
    speaker: "price",
    name: "[ CAPT. PRICE ]",
    text: "Chopper is inbound! ETA 60 seconds. Secure that LZ, Soap! They're throwing everything they've got at you!",
  },
  captured: {
    speaker: "price",
    name: "[ CAPT. PRICE ]",
    text: "Soap! Soap! Sinyal terputus... [static] ...dia tertangkap! Ghost, lacak beacon-nya. Dia dikirim ke ring Gulag. Bertahan hidup, Soap!",
  },
  respawned: {
    speaker: "price",
    name: "[ CAPT. PRICE ]",
    text: "Sinyal Soap kembali online! Dia berhasil! Soap, dapatkan posisi di LZ. Helikopter masih berjuang menembus zona udara!",
  },
  victory: {
    speaker: "price",
    name: "[ CAPT. PRICE ]",
    text: "Bravo Six is on the deck! Grab the rope, Soap! Ekstraksi berhasil. Bagus sekali, sersan. Kita pulang.",
  },
};

const commsState = {
  active: false,
  text: "",
  displayText: "",
  speaker: "",
  speakerName: "",
  charIndex: 0,
  lastCharTime: 0,
  charSpeed: 30, // ms per char
  hideTime: 0,
  onComplete: null,
};

function triggerComms(commsKey, onComplete = null) {
  const comms = commsDatabase[commsKey];
  if (!comms) return;

  // Synthesize radio static click
  sfx.playRadioStatic();

  commsState.active = true;
  commsState.text = comms.text;
  commsState.displayText = "";
  commsState.speaker = comms.speaker;
  commsState.speakerName = comms.name;
  commsState.charIndex = 0;
  commsState.lastCharTime = Date.now();
  commsState.hideTime = 0;
  commsState.onComplete = onComplete;

  const commsPanel = document.getElementById("hudCommsPanel");
  const speakerEl = document.getElementById("commsSpeaker");

  speakerEl.innerText = commsState.speakerName;
  speakerEl.className = `speaker-tag ${commsState.speaker}`;
  commsPanel.classList.add("active");
}

function updateComms() {
  if (!commsState.active) return;

  const now = Date.now();
  if (commsState.charIndex < commsState.text.length) {
    if (now - commsState.lastCharTime > commsState.charSpeed) {
      commsState.displayText += commsState.text[commsState.charIndex];
      commsState.charIndex++;
      commsState.lastCharTime = now;
      document.getElementById("commsText").innerText = commsState.displayText;

      // Play minor static clicks for typewriter
      if (commsState.charIndex % 3 === 0) {
        // Minor clicks
      }
    }
  } else if (commsState.hideTime === 0) {
    commsState.hideTime = now + 4200; // Display full message for 4.2 seconds
  } else if (now > commsState.hideTime) {
    // Hide panel
    commsState.active = false;
    document.getElementById("hudCommsPanel").classList.remove("active");
    sfx.playRadioStatic();

    if (commsState.onComplete) {
      commsState.onComplete();
    }
  }
}

// --- GAME CONFIGURATION AND STATE ---
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const state = {
  mode: "menu", // "menu", "playing", "gulag_wait", "gulag_playing", "gameover", "victory"
  stage: 1, // Instead of waves, we have 4 narrative stages
  stageTimer: 0,
  stageActive: false,
  survivalTimer: 60000, // Stage 4 countdown ETA 60s
  lastSpawnTime: 0,
  spawnInterval: 2800, // ms between enemy spawns (speeds up in Stage 4)
  arena: {
    width: 2400,
    height: 2400,
  },
  camera: {
    x: 0,
    y: 0,
  },
  shake: {
    x: 0,
    y: 0,
    amount: 0,
    decay: 0.9,
  },
  keys: {},
  mouse: {
    x: 0,
    y: 0,
    clientX: 0,
    clientY: 0,
    down: false,
  },
  player: null,
  entities: {
    enemies: [],
    bullets: [],
    grenades: [],
    particles: [],
    floatingTexts: [],
    crates: [],
  },
  gulagArena: {
    width: 900,
    height: 900,
  },
  audioMuted: false,
  inGulag: false,
};

// Handle Canvas Sizing
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// --- INPUT HANDLERS ---
window.addEventListener("keydown", (e) => {
  state.keys[e.code] = true;

  if (state.mode === "playing" && state.player) {
    if (e.code === "KeyE" || e.code === "KeyQ") {
      state.player.useStim();
    }
    if (e.code === "KeyR") {
      state.player.reloadM4();
    }
  }
});

window.addEventListener("keyup", (e) => {
  state.keys[e.code] = false;
});

canvas.addEventListener("mousemove", (e) => {
  state.mouse.clientX = e.clientX;
  state.mouse.clientY = e.clientY;
});

canvas.addEventListener("mousedown", (e) => {
  if (e.button === 0) {
    state.mouse.down = true;
    if (
      state.mode === "playing" &&
      state.player &&
      state.player.m4Ammo === 0 &&
      !state.player.reloading
    ) {
      state.player.reloadM4();
    }
  }
  if (e.button === 2) {
    e.preventDefault();
    if (
      (state.mode === "playing" || state.mode === "gulag_playing") &&
      state.player
    ) {
      state.player.throwSemtex();
    }
  }
});

canvas.addEventListener("mouseup", (e) => {
  if (e.button === 0) {
    state.mouse.down = false;
  }
});

canvas.addEventListener("contextmenu", (e) => e.preventDefault());

// --- WEAPON & SYSTEM PARAMETERS ---
class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 22;
    this.speed = 4.2;
    this.maxHealth = 100;
    this.health = 100;

    this.m4AmmoMax = 20;
    this.m4Ammo = 0;
    this.m4Reserve = 240;
    this.fireRate = 120;
    this.lastFired = 0;

    this.reloading = false;
    this.reloadDuration = 1400;
    this.reloadTimeStart = 0;

    this.semtexChargesMax = 3;
    this.semtexCharges = 3;
    this.semtexCooldownMax = 10000;
    this.semtexCooldownStart = 0;

    this.stimChargesMax = 2;
    this.stimCharges = 2;
    this.stimCooldownMax = 12000;
    this.stimCooldownStart = 0;

    this.stimActive = false;
    this.stimEnd = 0;
    this.stimSpeedMultiplier = 1.35;

    this.invulnerable = false;
    this.invulnerableEnd = 0;

    this.angle = 0;
  }

  update(dt) {
    let mx = 0;
    let my = 0;
    if (state.keys["KeyW"] || state.keys["ArrowUp"]) my = -1;
    if (state.keys["KeyS"] || state.keys["ArrowDown"]) my = 1;
    if (state.keys["KeyA"] || state.keys["ArrowLeft"]) mx = -1;
    if (state.keys["KeyD"] || state.keys["ArrowRight"]) mx = 1;

    let currentSpeed = this.speed;
    if (this.stimActive) {
      if (Date.now() > this.stimEnd) {
        this.stimActive = false;
      } else {
        currentSpeed *= this.stimSpeedMultiplier;
      }
    }

    if (mx !== 0 && my !== 0) {
      mx *= 0.7071;
      my *= 0.7071;
    }

    this.x += mx * currentSpeed;
    this.y += my * currentSpeed;

    const activeWidth = state.inGulag
      ? state.gulagArena.width
      : state.arena.width;
    const activeHeight = state.inGulag
      ? state.gulagArena.height
      : state.arena.height;

    this.x = Math.max(this.radius, Math.min(activeWidth - this.radius, this.x));
    this.y = Math.max(
      this.radius,
      Math.min(activeHeight - this.radius, this.y),
    );

    const screenPx = this.x - state.camera.x;
    const screenPy = this.y - state.camera.y;
    this.angle = Math.atan2(state.mouse.y - screenPy, state.mouse.x - screenPx);

    if (
      state.mouse.down &&
      !this.reloading &&
      (state.mode === "playing" || state.mode === "gulag_playing")
    ) {
      this.fireM4();
    }

    const now = Date.now();

    // Semtex recharge
    if (this.semtexCharges < this.semtexChargesMax) {
      const elapsed = now - this.semtexCooldownStart;
      const secondsLeft = Math.ceil((this.semtexCooldownMax - elapsed) / 1000);

      const semtexEl = document.getElementById("cooldownSemtex");
      if (elapsed >= this.semtexCooldownMax) {
        this.semtexCharges++;
        sfx.playAlert();
        if (this.semtexCharges < this.semtexChargesMax) {
          this.semtexCooldownStart = now;
        } else {
          semtexEl.parentElement.classList.remove("cooldown");
        }
      } else {
        semtexEl.parentElement.classList.add("cooldown");
        semtexEl.innerText = `${secondsLeft}S`;
      }
    }

    // Stim pack recharge
    if (this.stimCharges < this.stimChargesMax) {
      const elapsed = now - this.stimCooldownStart;
      const secondsLeft = Math.ceil((this.stimCooldownMax - elapsed) / 1000);

      const stimEl = document.getElementById("cooldownStim");
      if (elapsed >= this.stimCooldownMax) {
        this.stimCharges++;
        sfx.playAlert();
        if (this.stimCharges < this.stimChargesMax) {
          this.stimCooldownStart = now;
        } else {
          stimEl.parentElement.classList.remove("cooldown");
        }
      } else {
        stimEl.parentElement.classList.add("cooldown");
        stimEl.innerText = `${secondsLeft}S`;
      }
    }

    if (this.reloading && now > this.reloadTimeStart + this.reloadDuration) {
      const needed = this.m4AmmoMax - this.m4Ammo;
      const transferred = Math.min(needed, this.m4Reserve);
      this.m4Ammo += transferred;
      this.m4Reserve -= transferred;
      this.reloading = false;
    }

    if (this.invulnerable && now > this.invulnerableEnd) {
      this.invulnerable = false;
    }
  }

  fireM4() {
    const now = Date.now();
    if (now - this.lastFired < this.fireRate) return;

    if (this.m4Ammo <= 0) {
      sfx.playEmpty();
      this.lastFired = now + 150;
      return;
    }

    this.m4Ammo--;
    this.lastFired = now;

    sfx.playShoot();
    triggerScreenShake(3);

    const bSpeed = 16;
    const spread = (Math.random() - 0.5) * 0.06;
    const finalAngle = this.angle + spread;

    const bx = this.x + Math.cos(this.angle) * this.radius;
    const by = this.y + Math.sin(this.angle) * this.radius;

    state.entities.bullets.push(new Bullet(bx, by, finalAngle, bSpeed, true));

    for (let i = 0; i < 4; i++) {
      state.entities.particles.push(
        new Particle(
          bx,
          by,
          (Math.random() - 0.5) * 3 + Math.cos(this.angle) * 3,
          (Math.random() - 0.5) * 3 + Math.sin(this.angle) * 3,
          Math.random() * 2 + 1.5,
          `rgba(230, ${Math.floor(Math.random() * 60) + 120}, 40, 0.75)`,
          12 + Math.random() * 10,
        ),
      );
    }

    const casingAngle = this.angle - Math.PI / 2 + (Math.random() - 0.5) * 0.4;
    state.entities.particles.push(
      new Particle(
        this.x - Math.cos(this.angle) * 5,
        this.y - Math.sin(this.angle) * 5,
        Math.cos(casingAngle) * (Math.random() * 2.5 + 1.5),
        Math.sin(casingAngle) * (Math.random() * 2.5 + 1.5),
        1.8,
        "#b5891d",
        30 + Math.random() * 15,
        true,
      ),
    );
  }

  reloadM4() {
    if (this.reloading || this.m4Ammo === this.m4AmmoMax || this.m4Reserve <= 0)
      return;
    this.reloading = true;
    this.reloadTimeStart = Date.now();
  }

  throwSemtex() {
    if (this.semtexCharges <= 0) return;

    this.semtexCharges--;
    if (this.semtexCharges === this.semtexChargesMax - 1) {
      this.semtexCooldownStart = Date.now();
    }

    const bx = this.x + Math.cos(this.angle) * this.radius;
    const by = this.y + Math.sin(this.angle) * this.radius;

    const dx = state.mouse.x + state.camera.x - bx;
    const dy = state.mouse.y + state.camera.y - by;
    const dist = Math.min(300, Math.sqrt(dx * dx + dy * dy));
    const angle = Math.atan2(dy, dx);
    const speed = dist / 25;

    state.entities.grenades.push(
      new Semtex(
        bx,
        by,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        dist,
      ),
    );
  }

  useStim() {
    if (this.stimCharges <= 0 || this.health === this.maxHealth) return;

    this.stimCharges--;
    if (this.stimCharges === this.stimChargesMax - 1) {
      this.stimCooldownStart = Date.now();
    }

    sfx.playStim();

    this.health = Math.min(this.maxHealth, this.health + 50);
    this.stimActive = true;
    this.stimEnd = Date.now() + 4000;

    triggerHealIndicator();

    state.entities.floatingTexts.push(
      new FloatingText(
        this.x,
        this.y - 20,
        "VITALS STABILIZED +50HP",
        "#7a8c73",
      ),
    );

    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2 + 0.8;
      state.entities.particles.push(
        new Particle(
          this.x,
          this.y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          Math.random() * 3 + 1.5,
          `rgba(122, 140, 115, ${Math.random() * 0.3 + 0.4})`,
          35 + Math.random() * 15,
        ),
      );
    }
  }

  takeDamage(amount) {
    if (this.invulnerable) return;

    this.health = Math.max(0, this.health - amount);
    sfx.playDamage();
    triggerScreenShake(6);
    triggerDamageIndicator();

    for (let i = 0; i < 8; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2.5 + 0.8;
      state.entities.particles.push(
        new Particle(
          this.x,
          this.y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          Math.random() * 2.5 + 1.5,
          "rgba(139, 0, 0, 0.7)",
          20 + Math.random() * 15,
        ),
      );
    }

    if (this.health <= 0) {
      handlePlayerDefeat();
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);

    if (this.invulnerable && Math.floor(Date.now() / 100) % 2 === 0) {
      ctx.beginPath();
      ctx.arc(0, 0, this.radius + 6, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    if (this.stimActive) {
      ctx.beginPath();
      ctx.arc(0, 0, this.radius + 5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(122, 140, 115, 0.6)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.rotate(this.angle);

    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#272a2d";
    ctx.strokeStyle = varCss("--tactical-green-light");
    ctx.lineWidth = 2.5;
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#4a5347";
    ctx.fillRect(8, -13, 14, 5);
    ctx.fillRect(8, 8, 14, 5);

    ctx.fillStyle = "#161819";
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 0.5;
    ctx.fillRect(16, -4, 18, 8);
    ctx.strokeRect(16, -4, 18, 8);

    ctx.fillStyle = "#272a2d";
    ctx.fillRect(34, -2.5, 2, 5);

    ctx.beginPath();
    ctx.moveTo(35, 0);
    ctx.lineTo(600, 0);
    ctx.strokeStyle = "rgba(180, 50, 50, 0.12)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(3, 0, 11, -Math.PI / 3, Math.PI / 3);
    ctx.fillStyle = "#0f1112";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(6, 0, 2, 0, Math.PI * 2);
    ctx.fillStyle = "#d97706";
    ctx.fill();

    ctx.restore();

    if (this.reloading) {
      const elapsed = Date.now() - this.reloadTimeStart;
      const progress = Math.min(1, elapsed / this.reloadDuration);

      ctx.save();
      ctx.beginPath();
      ctx.arc(
        this.x,
        this.y,
        this.radius + 12,
        -Math.PI / 2,
        -Math.PI / 2 + Math.PI * 2 * progress,
      );
      ctx.strokeStyle = "rgba(194, 65, 12, 0.8)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  }
}

// --- ENTITIES SPECIFICATIONS ---

class Bullet {
  constructor(x, y, angle, speed, fromPlayer) {
    this.x = x;
    this.y = y;
    this.dx = Math.cos(angle) * speed;
    this.dy = Math.sin(angle) * speed;
    this.radius = fromPlayer ? 3.2 : 4.5;
    this.fromPlayer = fromPlayer;
    this.life = 120;
    this.damage = fromPlayer ? 25 : 12;
    this.color = fromPlayer ? "#ffdd77" : "#ef4444";
  }

  update() {
    this.x += this.dx;
    this.y += this.dy;
    this.life--;
  }

  draw() {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(this.x - this.dx * 0.8, this.y - this.dy * 0.8);
    ctx.lineTo(this.x, this.y);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = this.radius * 0.7;
    ctx.stroke();
    ctx.restore();
  }
}

class Enemy {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;

    switch (type) {
      case "runner":
        this.radius = 16;
        this.speed = 4.8;
        this.maxHealth = 40;
        this.health = 40;
        this.color = "#a16207";
        this.damage = 10;
        this.points = 150;
        break;
      case "juggernaut":
        this.radius = 35;
        this.speed = 1.6;
        this.maxHealth = 220;
        this.health = 220;
        this.color = "#7f1d1d";
        this.damage = 25;
        this.points = 500;
        this.fireInterval = 1500;
        this.lastFired = 0;
        break;
      case "jailer":
        this.radius = 32;
        this.speed = 3.2;
        this.maxHealth = 180;
        this.health = 180;
        this.color = "#475569";
        this.damage = 30;
        this.points = 1000;
        break;
      case "grunt":
      default:
        this.radius = 20;
        this.speed = 2.8;
        this.maxHealth = 80;
        this.health = 80;
        this.color = "#78716c";
        this.damage = 15;
        this.points = 100;
    }

    this.targetX = x;
    this.targetY = y;
    this.angle = 0;
    this.slowDuration = 0;
    this.slowFactor = 1.0;
  }

  update(dt) {
    if (!state.player) return;

    this.targetX = state.player.x;
    this.targetY = state.player.y;

    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    this.angle = Math.atan2(dy, dx);

    let activeSpeed = this.speed;
    if (this.slowDuration > 0) {
      this.slowDuration -= dt;
      activeSpeed *= this.slowFactor;
    }

    if (dist > 5) {
      this.x += Math.cos(this.angle) * activeSpeed;
      this.y += Math.sin(this.angle) * activeSpeed;
    }

    if (this.type === "juggernaut") {
      const now = Date.now();
      if (now - this.lastFired > this.fireInterval && dist < 500) {
        this.lastFired = now;
        state.entities.bullets.push(
          new Bullet(
            this.x + Math.cos(this.angle) * this.radius,
            this.y + Math.sin(this.angle) * this.radius,
            this.angle,
            8,
            false,
          ),
        );
      }
    }
  }

  takeDamage(amount) {
    this.health = Math.max(0, this.health - amount);

    for (let i = 0; i < 4; i++) {
      const angle = this.angle + Math.PI + (Math.random() - 0.5) * 1.5;
      const speed = Math.random() * 2.5 + 0.8;
      state.entities.particles.push(
        new Particle(
          this.x,
          this.y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          Math.random() * 2 + 1,
          "rgba(139, 0, 0, 0.6)",
          15 + Math.random() * 12,
        ),
      );
    }

    if (this.health <= 0) {
      for (let i = 0; i < 12; i++) {
        const pAngle = Math.random() * Math.PI * 2;
        const pSpeed = Math.random() * 3 + 1;
        state.entities.particles.push(
          new Particle(
            this.x,
            this.y,
            Math.cos(pAngle) * pSpeed,
            Math.sin(pAngle) * pSpeed,
            Math.random() * 3.5 + 1.5,
            this.type === "runner" ? "#a16207" : "rgba(120, 20, 20, 0.75)",
            35 + Math.random() * 25,
          ),
        );
      }

      totalKills++;

      if (this.type === "juggernaut" || Math.random() < 0.12) {
        spawnSupplyCrate(this.x, this.y);
      }

      state.entities.floatingTexts.push(
        new FloatingText(this.x, this.y - 10, `+${this.points}`, "#7a8c73"),
      );
      sfx.playClick();
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#1e2225";
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2.5;
    ctx.fill();
    ctx.stroke();

    if (this.type === "runner") {
      ctx.fillStyle = "#a16207";
      ctx.fillRect(-18, -2.5, 6, 5);

      ctx.beginPath();
      ctx.moveTo(10, -6);
      ctx.lineTo(17, -8);
      ctx.lineTo(13, -1);
      ctx.lineTo(17, 5);
      ctx.lineTo(10, 2);
      ctx.fillStyle = "#d97706";
      ctx.fill();
    } else if (this.type === "juggernaut") {
      ctx.fillStyle = "#292524";
      ctx.fillRect(-38, -16, 12, 32);

      ctx.fillStyle = "#7f1d1d";
      ctx.fillRect(8, 7, 16, 8);
      ctx.fillStyle = "#111827";
      ctx.fillRect(20, 3, 14, 11);
    } else {
      ctx.fillStyle = "#78716c";
      ctx.fillRect(8, -10, 8, 4);
      ctx.fillRect(8, 6, 8, 4);
    }

    ctx.beginPath();
    ctx.arc(6, 0, 4, -Math.PI / 3, Math.PI / 3);
    ctx.fillStyle = "#e5e7eb";
    ctx.fill();

    ctx.restore();

    if (this.health < this.maxHealth) {
      const barW = this.radius * 1.8;
      const barH = 3;
      const pct = this.health / this.maxHealth;

      ctx.save();
      ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
      ctx.fillRect(this.x - barW / 2, this.y - this.radius - 10, barW, barH);

      ctx.fillStyle = this.color;
      ctx.fillRect(
        this.x - barW / 2,
        this.y - this.radius - 10,
        barW * pct,
        barH,
      );
      ctx.restore();
    }
  }
}

class Semtex {
  constructor(x, y, dx, dy, targetDist) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = 7;
    this.startX = x;
    this.startY = y;
    this.targetDist = targetDist;
    this.stuckTo = null;
    this.flying = true;
    this.fuseTime = 2200;
    this.spawnTime = Date.now();
    this.lastFlash = 0;
    this.flashRate = 350;
    this.flashColor = "rgba(255, 0, 0, 0.4)";
    this.flashOn = false;
  }

  update() {
    const elapsed = Date.now() - this.spawnTime;

    if (this.flying) {
      this.x += this.dx;
      this.y += this.dy;

      const lx = this.x - this.startX;
      const ly = this.y - this.startY;
      const distFlown = Math.sqrt(lx * lx + ly * ly);

      if (distFlown >= this.targetDist) {
        this.flying = false;
        this.dx = 0;
        this.dy = 0;
      }

      for (const enemy of state.entities.enemies) {
        const ex = this.x - enemy.x;
        const ey = this.y - enemy.y;
        const edist = Math.sqrt(ex * ex + ey * ey);
        if (edist < enemy.radius + this.radius) {
          this.stuckTo = enemy;
          this.flying = false;
          break;
        }
      }
    } else if (this.stuckTo) {
      if (this.stuckTo.health <= 0) {
        this.stuckTo = null;
      } else {
        this.x = this.stuckTo.x;
        this.y = this.stuckTo.y;
      }
    }

    const remaining = this.fuseTime - elapsed;
    if (remaining < 500) this.flashRate = 60;
    else if (remaining < 1000) this.flashRate = 120;
    else if (remaining < 1600) this.flashRate = 220;

    const now = Date.now();
    if (now - this.lastFlash > this.flashRate) {
      this.lastFlash = now;
      this.flashOn = !this.flashOn;
      if (this.flashOn) {
        sfx.playClick();
      }
    }

    if (elapsed >= this.fuseTime) {
      this.explode();
      return false;
    }
    return true;
  }

  explode() {
    sfx.playExplode();
    triggerScreenShake(20);

    const expRadius = 160;

    for (const enemy of state.entities.enemies) {
      const dx = enemy.x - this.x;
      const dy = enemy.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < expRadius) {
        const dmgPct = 1 - dist / expRadius;
        const damage = Math.floor(180 * dmgPct);
        enemy.takeDamage(damage);

        enemy.x += (dx / dist) * 16 * dmgPct;
        enemy.y += (dy / dist) * 16 * dmgPct;
      }
    }

    if (state.player) {
      const dx = state.player.x - this.x;
      const dy = state.player.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < expRadius) {
        const dmgPct = 1 - dist / expRadius;
        state.player.takeDamage(Math.floor(60 * dmgPct));
      }
    }

    for (let i = 0; i < 35; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 1.5;
      const size = Math.random() * 10 + 6;

      state.entities.particles.push(
        new Particle(
          this.x,
          this.y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          size,
          `rgba(${220 + Math.floor(Math.random() * 20)}, ${Math.floor(Math.random() * 100) + 60}, 20, ${Math.random() * 0.4 + 0.45})`,
          35 + Math.random() * 20,
        ),
      );
    }
    for (let i = 0; i < 15; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.5 + 0.3;
      const size = Math.random() * 20 + 10;

      state.entities.particles.push(
        new Particle(
          this.x,
          this.y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          size,
          "rgba(80, 80, 85, 0.35)",
          50 + Math.random() * 25,
        ),
      );
    }
  }

  draw() {
    ctx.save();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#3c3f41";
    ctx.strokeStyle = "#5a5f62";
    ctx.lineWidth = 1;
    ctx.fill();
    ctx.stroke();

    if (this.stuckTo) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + 4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(153, 27, 27, 0.7)";
      ctx.stroke();
    }

    if (this.flashOn) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "#b91c1c";
      ctx.fill();
    }
    ctx.restore();
  }
}

class Particle {
  constructor(x, y, dx, dy, size, color, life, isCasing = false) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.size = size;
    this.maxSize = size;
    this.color = color;
    this.maxLife = life;
    this.life = life;
    this.isCasing = isCasing;
    this.angle = isCasing ? Math.random() * Math.PI * 2 : 0;
    this.angularSpeed = isCasing ? (Math.random() - 0.5) * 0.15 : 0;
  }

  update() {
    if (this.isCasing) {
      this.x += this.dx;
      this.y += this.dy;
      this.dx *= 0.93;
      this.dy *= 0.93;
      this.angle += this.angularSpeed;
      this.angularSpeed *= 0.95;
    } else {
      this.x += this.dx;
      this.y += this.dy;
    }
    this.life--;

    if (!this.isCasing) {
      this.size = this.maxSize * (this.life / this.maxLife);
    }
  }

  draw() {
    ctx.save();
    if (this.isCasing) {
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.fillStyle = this.color;
      ctx.fillRect(-3, -1.2, 5, 2);
    } else {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
    ctx.restore();
  }
}

class FloatingText {
  constructor(x, y, text, color) {
    this.x = x;
    this.y = y;
    this.text = text;
    this.color = color;
    this.life = 60;
    this.maxLife = 60;
  }

  update() {
    this.y -= 0.6;
    this.life--;
  }

  draw() {
    ctx.save();
    ctx.font = "bold 13px 'Barlow Condensed', sans-serif";
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 3;
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.globalAlpha = this.life / this.maxLife;
    ctx.textAlign = "center";
    ctx.fillText(this.text, this.x, this.y);
    ctx.restore();
  }
}

class SupplyCrate {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 16;
    this.color = varCss("--tactical-green-light");
    this.pulse = 0;
  }

  update() {
    this.pulse += 0.04;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);

    ctx.beginPath();
    ctx.arc(0, 0, this.radius + 4 + Math.sin(this.pulse) * 3, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(122, 140, 115, 0.25)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#1e2225";
    ctx.strokeStyle = varCss("--tactical-green-light");
    ctx.lineWidth = 2;

    ctx.fillRect(-10, -10, 20, 20);
    ctx.strokeRect(-10, -10, 20, 20);

    ctx.strokeStyle = "rgba(122, 140, 115, 0.4)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-10, -10);
    ctx.lineTo(10, 10);
    ctx.moveTo(10, -10);
    ctx.lineTo(-10, 10);
    ctx.stroke();

    ctx.restore();
  }

  collect() {
    if (!state.player) return;

    sfx.playAlert();

    const roll = Math.random();
    if (roll < 0.45) {
      state.player.m4Reserve = Math.min(180, state.player.m4Reserve + 60);
      state.entities.floatingTexts.push(
        new FloatingText(this.x, this.y - 12, "+60 M4 AMMO", "#ffd700"),
      );
    } else if (roll < 0.75) {
      state.player.stimCharges = Math.min(
        state.player.stimChargesMax,
        state.player.stimCharges + 1,
      );
      state.entities.floatingTexts.push(
        new FloatingText(this.x, this.y - 12, "+1 STIM PACK", "#7a8c73"),
      );
    } else {
      state.player.semtexCharges = Math.min(
        state.player.semtexChargesMax,
        state.player.semtexCharges + 1,
      );
      state.entities.floatingTexts.push(
        new FloatingText(this.x, this.y - 12, "+1 SEMTEX GRENADE", "#c2410c"),
      );
    }
  }
}

function spawnSupplyCrate(x, y) {
  state.entities.crates.push(new SupplyCrate(x, y));
}

// --- GENERAL ENGINE SYSTEMS ---

function updateCamera() {
  if (!state.player) return;

  const targetX = state.player.x - canvas.width / 2;
  const targetY = state.player.y - canvas.height / 2;

  state.camera.x += (targetX - state.camera.x) * 0.08;
  state.camera.y += (targetY - state.camera.y) * 0.08;

  const activeWidth = state.inGulag
    ? state.gulagArena.width
    : state.arena.width;
  const activeHeight = state.inGulag
    ? state.gulagArena.height
    : state.arena.height;

  state.camera.x = Math.max(
    0,
    Math.min(activeWidth - canvas.width, state.camera.x),
  );
  state.camera.y = Math.max(
    0,
    Math.min(activeHeight - canvas.height, state.camera.y),
  );

  if (state.shake.amount > 0.1) {
    state.shake.x = (Math.random() - 0.5) * state.shake.amount;
    state.shake.y = (Math.random() - 0.5) * state.shake.amount;
    state.shake.amount *= state.shake.decay;
  } else {
    state.shake.x = 0;
    state.shake.y = 0;
    state.shake.amount = 0;
  }
}

function triggerScreenShake(amount) {
  state.shake.amount = amount;
}

function triggerDamageIndicator() {
  const el = document.getElementById("damageIndicator");
  el.className = "hurt";
  setTimeout(() => {
    if (el.className === "hurt") el.className = "";
  }, 100);
}

function triggerHealIndicator() {
  const el = document.getElementById("damageIndicator");
  el.className = "heal";
  setTimeout(() => {
    if (el.className === "heal") el.className = "";
  }, 150);
}

function varCss(varName) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
}

// --- STAGE NARRATIVE PROGRESSION SYSTEM ---

function startStage() {
  if (state.mode === "gulag_playing") return;

  state.stageActive = true;
  state.stageTimer = Date.now();

  // Clear entities for fresh stage start
  state.entities.enemies = [];
  state.entities.bullets = [];
  state.entities.grenades = [];

  // Trigger dialogue based on active Stage
  if (state.stage === 1) {
    triggerComms("stage1Start", () => {
      spawnInitialStageEnemies();
    });
  } else if (state.stage === 2) {
    triggerComms("stage2Start", () => {
      spawnInitialStageEnemies();
    });
  } else if (state.stage === 3) {
    triggerComms("stage3Start", () => {
      spawnInitialStageEnemies();
    });
  } else if (state.stage === 4) {
    state.survivalTimer = 60000; // Initialize 60s extraction countdown
    state.spawnInterval = 2800; // Spawn rates
    state.lastSpawnTime = Date.now();

    triggerComms("stage4Start");
  }
}

function spawnInitialStageEnemies() {
  let count = 6;
  if (state.stage === 2) count = 8;
  if (state.stage === 3) count = 7;

  for (let i = 0; i < count; i++) {
    spawnStageEnemy();
  }
}

function spawnStageEnemy() {
  if (!state.player) return;

  let type = "grunt";

  if (state.stage === 1) {
    type = "grunt";
  } else if (state.stage === 2) {
    type = Math.random() < 0.4 ? "runner" : "grunt";
  } else if (state.stage === 3) {
    const roll = Math.random();
    if (roll < 0.25) type = "juggernaut";
    else if (roll < 0.55) type = "runner";
    else type = "grunt";
  } else if (state.stage === 4) {
    // Extraction chaotic spawn
    const roll = Math.random();
    if (roll < 0.18) type = "juggernaut";
    else if (roll < 0.48) type = "runner";
    else type = "grunt";
  }

  let sx = Math.random() * state.arena.width;
  let sy = Math.random() * state.arena.height;

  while (true) {
    const dx = sx - state.player.x;
    const dy = sy - state.player.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > 350) break;
    sx = Math.random() * state.arena.width;
    sy = Math.random() * state.arena.height;
  }

  state.entities.enemies.push(new Enemy(sx, sy, type));
}

function checkStageCompletion() {
  if (state.mode !== "playing" || !state.stageActive) return;

  // Stages 1-3 completion is based on clearing all hostiles
  if (state.stage < 4) {
    if (state.entities.enemies.length === 0) {
      state.stageActive = false;

      const successMsg = `ZONE CLEAR // STAGE ${state.stage} SECURED`;
      state.entities.floatingTexts.push(
        new FloatingText(
          state.player.x,
          state.player.y - 80,
          successMsg,
          "#7a8c73",
        ),
      );

      sfx.playAlert();

      // Auto refills ammo
      state.player.m4Reserve = Math.min(120, state.player.m4Reserve + 60);

      setTimeout(() => {
        if (state.mode === "playing") {
          state.stage++;
          startStage();
        }
      }, 3000);
    }
  }
  // Stage 4 completion is handled by the survival timer countdown in gameTick()
}

// --- DEFEAT & GULAG FLOWS ---

function handlePlayerDefeat() {
  if (state.mode === "playing") {
    state.mode = "gulag_wait";
    totalDeaths++;
    isLive = false;

    document.getElementById("gameHud").classList.remove("active");

    // Trigger price dispatch radio call on capture
    triggerComms("captured", () => {
      const gulagModal = document.getElementById("gulagScreen");
      gulagModal.classList.add("active");
    });
  } else if (state.mode === "gulag_playing") {
    triggerPermanentGameOver();
  }
}

function startGulagDuel() {
  document.getElementById("gulagScreen").classList.remove("active");

  state.mode = "gulag_playing";
  state.inGulag = true;
  sfx.playAlert();

  state.player = new Player(
    state.gulagArena.width / 2,
    state.gulagArena.height / 2,
  );
  state.player.health = 100;
  state.player.m4Ammo = 30;
  state.player.m4Reserve = 60;
  state.player.semtexCharges = 1;
  state.player.stimCharges = 0;

  state.entities.bullets = [];
  state.entities.grenades = [];
  state.entities.particles = [];
  state.entities.crates = [];
  state.entities.floatingTexts = [];

  state.entities.enemies = [
    new Enemy(
      state.gulagArena.width - 150,
      state.gulagArena.height - 150,
      "jailer",
    ),
  ];

  state.camera.x = 0;
  state.camera.y = 0;

  document.getElementById("gameHud").classList.add("active");
}

function checkGulagWin() {
  if (state.mode === "gulag_playing" && state.entities.enemies.length === 0) {
    state.mode = "playing";
    state.inGulag = false;
    isLive = true;

    state.player.health = 100;
    state.player.invulnerable = true;
    state.player.invulnerableEnd = Date.now() + 3000;
    state.player.stimCharges = Math.max(1, state.player.stimCharges);
    state.player.semtexCharges = Math.max(1, state.player.semtexCharges);

    state.player.x = state.arena.width / 2;
    state.player.y = state.arena.height / 2;

    state.entities.bullets = [];
    state.entities.grenades = [];
    state.entities.enemies = [];

    // Price welcomes Soap back
    triggerComms("respawned", () => {
      // Re-trigger/continue waves
      if (state.stage === 4) {
        state.lastSpawnTime = Date.now();
      } else {
        spawnInitialStageEnemies();
      }
    });
  }
}

function triggerPermanentGameOver() {
  state.mode = "gameover";
  isLive = false;

  console.log("GAME OVER. MATCH REPORT GENERATED:", getMatchReport());

  document.getElementById("gameHud").classList.remove("active");

  document.getElementById("repPlayerName").innerText = playerName.toUpperCase();
  document.getElementById("repWeapon").innerText =
    playerLoadout[0] + " CARBINE";
  document.getElementById("repKills").innerText = totalKills;
  document.getElementById("repDeaths").innerText = totalDeaths;
  document.getElementById("repKda").innerText = calculateKDA(
    totalKills,
    totalDeaths,
  );

  document.getElementById("repStatus").innerText = "KIA";
  document.getElementById("repStatus").style.color = "var(--tactical-red)";

  document.getElementById("matchReportScreen").classList.add("active");
}

function triggerMissionVictory() {
  state.mode = "victory";
  isLive = false;

  console.log("MISSION ACCOMPLISHED. SCORECARD:", getMatchReport());

  document.getElementById("gameHud").classList.remove("active");

  // Price radio chatter coordinates chopper mlanding
  triggerComms("victory", () => {
    // Display cinematic success panel
    document.getElementById("vicPlayerName").innerText =
      playerName.toUpperCase();
    document.getElementById("vicWeapon").innerText =
      playerLoadout[0] + " CARBINE";
    document.getElementById("vicKills").innerText = totalKills;
    document.getElementById("vicDeaths").innerText = totalDeaths;
    document.getElementById("vicKda").innerText = calculateKDA(
      totalKills,
      totalDeaths,
    );

    document.getElementById("victoryScreen").classList.add("active");
  });
}

// --- RENDERING ROUTINES ---

function drawArenaGrid() {
  const activeWidth = state.inGulag
    ? state.gulagArena.width
    : state.arena.width;
  const activeHeight = state.inGulag
    ? state.gulagArena.height
    : state.arena.height;

  ctx.fillStyle = "#15181b";
  ctx.fillRect(0, 0, activeWidth, activeHeight);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.015)";
  ctx.lineWidth = 1;
  const gridSize = 80;

  for (let x = 0; x < activeWidth; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, activeHeight);
    ctx.stroke();
  }
  for (let y = 0; y < activeHeight; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(activeWidth, y);
    ctx.stroke();
  }

  ctx.strokeStyle = state.inGulag
    ? "var(--tactical-red)"
    : "var(--tactical-green)";
  ctx.lineWidth = 5;
  ctx.strokeRect(0, 0, activeWidth, activeHeight);
}

function updateHudUI() {
  if (!state.player) return;

  document.getElementById("hudPlayerName").innerText = playerName.toUpperCase();
  document.getElementById("hudKills").innerText = totalKills;
  document.getElementById("hudDeaths").innerText = totalDeaths;
  document.getElementById("hudKda").innerText = calculateKDA(
    totalKills,
    totalDeaths,
  );

  // Custom HUD descriptions for different Stages
  if (state.mode === "gulag_playing") {
    document.getElementById("hudWave").innerText = "GULAG TRIAL";
  } else if (state.stage === 1) {
    document.getElementById("hudWave").innerText = "STAGE 1 // PERIMETER";
  } else if (state.stage === 2) {
    document.getElementById("hudWave").innerText = "STAGE 2 // FLANKING";
  } else if (state.stage === 3) {
    document.getElementById("hudWave").innerText = "STAGE 3 // JUGGERNAUT";
  } else if (state.stage === 4) {
    const secondsLeft = Math.max(0, state.survivalTimer / 1000).toFixed(1);
    document.getElementById("hudWave").innerText =
      `LZ EXTRACTION // ${secondsLeft}S`;
  }

  const hpPct = Math.max(0, state.player.health / state.player.maxHealth);
  const hpPercentText = Math.floor(hpPct * 100);
  document.getElementById("hudHpPercent").innerText = `${hpPercentText}%`;

  const fillEl = document.getElementById("hudHealthFill");
  fillEl.style.width = `${hpPercentText}%`;

  fillEl.className = "health-bar-fill";
  if (hpPct <= 0.25) {
    fillEl.classList.add("critical");
  } else if (hpPct <= 0.5) {
    fillEl.classList.add("warning");
  }

  if (state.player.reloading) {
    document.getElementById("hudM4Ammo").innerText = "RELOAD //";
  } else {
    document.getElementById("hudM4Ammo").innerText =
      `${state.player.m4Ammo} / ${state.player.m4Reserve}`;
  }

  document.getElementById("hudSemtexCount").innerText =
    state.player.semtexCharges;
  document.getElementById("hudStimCount").innerText = state.player.stimCharges;
}

// --- MAIN ENGINE TICK GAME LOOP ---

let lastTime = 0;

function gameTick(timestamp) {
  if (!lastTime) lastTime = timestamp;
  const dt = timestamp - lastTime;
  lastTime = timestamp;

  // Update story dialogues scroll typewriter states
  updateComms();

  state.mouse.x = state.mouse.clientX;
  state.mouse.y = state.mouse.clientY;

  // 1. UPDATE LOGIC
  if (state.mode === "playing" || state.mode === "gulag_playing") {
    if (state.player) {
      state.player.update(dt);
    }

    // Special Stage 4 (Extraction survival countdown timer)
    if (state.mode === "playing" && state.stage === 4 && state.stageActive) {
      state.survivalTimer -= dt;

      // Spawn progressively faster during hold LZ countdown
      const now = Date.now();

      // Speed up intervals relative to timer remaining (down to 1.1 seconds spawn intervals)
      const ratio = Math.max(0, state.survivalTimer / 60000);
      const activeInterval = 1100 + ratio * 1700;

      if (now - state.lastSpawnTime > activeInterval) {
        state.lastSpawnTime = now;
        spawnStageEnemy();
      }

      if (state.survivalTimer <= 0) {
        state.survivalTimer = 0;
        state.stageActive = false;
        triggerMissionVictory();
      }
    }

    for (let i = state.entities.bullets.length - 1; i >= 0; i--) {
      const b = state.entities.bullets[i];
      b.update();

      if (b.life <= 0) {
        state.entities.bullets.splice(i, 1);
        continue;
      }

      const activeW = state.inGulag
        ? state.gulagArena.width
        : state.arena.width;
      const activeH = state.inGulag
        ? state.gulagArena.height
        : state.arena.height;
      if (b.x < 0 || b.x > activeW || b.y < 0 || b.y > activeH) {
        state.entities.bullets.splice(i, 1);
        continue;
      }

      let hit = false;
      if (b.fromPlayer) {
        for (let j = state.entities.enemies.length - 1; j >= 0; j--) {
          const enemy = state.entities.enemies[j];
          const dist = Math.hypot(b.x - enemy.x, b.y - enemy.y);
          if (dist < enemy.radius + b.radius) {
            enemy.takeDamage(b.damage);
            if (enemy.health <= 0) {
              state.entities.enemies.splice(j, 1);
            }
            hit = true;
            break;
          }
        }
      } else {
        if (state.player) {
          const dist = Math.hypot(b.x - state.player.x, b.y - state.player.y);
          if (dist < state.player.radius + b.radius) {
            state.player.takeDamage(b.damage);
            hit = true;
          }
        }
      }

      if (hit) {
        state.entities.bullets.splice(i, 1);
      }
    }

    for (let i = state.entities.enemies.length - 1; i >= 0; i--) {
      const enemy = state.entities.enemies[i];
      enemy.update(dt);

      if (state.player) {
        const dist = Math.hypot(
          enemy.x - state.player.x,
          enemy.y - state.player.y,
        );
        if (dist < enemy.radius + state.player.radius) {
          state.player.takeDamage(enemy.damage * 0.05);
        }
      }
    }

    for (let i = state.entities.grenades.length - 1; i >= 0; i--) {
      const g = state.entities.grenades[i];
      const keep = g.update();
      if (!keep) {
        state.entities.grenades.splice(i, 1);
      }
    }

    for (let i = state.entities.particles.length - 1; i >= 0; i--) {
      const p = state.entities.particles[i];
      p.update();
      if (p.life <= 0) {
        state.entities.particles.splice(i, 1);
      }
    }

    for (let i = state.entities.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.entities.floatingTexts[i];
      ft.update();
      if (ft.life <= 0) {
        state.entities.floatingTexts.splice(i, 1);
      }
    }

    for (let i = state.entities.crates.length - 1; i >= 0; i--) {
      const crate = state.entities.crates[i];
      crate.update();

      if (state.player) {
        const dist = Math.hypot(
          crate.x - state.player.x,
          crate.y - state.player.y,
        );
        if (dist < crate.radius + state.player.radius) {
          crate.collect();
          state.entities.crates.splice(i, 1);
        }
      }
    }

    updateCamera();

    if (state.mode === "playing") {
      checkStageCompletion();
    } else if (state.mode === "gulag_playing") {
      checkGulagWin();
    }

    updateHudUI();
  }

  // 2. RENDERING SCENE PAINT
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.translate(
    -state.camera.x + state.shake.x,
    -state.camera.y + state.shake.y,
  );

  if (state.mode !== "menu") {
    drawArenaGrid();

    for (const crate of state.entities.crates) {
      crate.draw();
    }

    for (const particle of state.entities.particles) {
      particle.draw();
    }

    for (const bullet of state.entities.bullets) {
      bullet.draw();
    }

    for (const grenade of state.entities.grenades) {
      grenade.draw();
    }

    for (const enemy of state.entities.enemies) {
      enemy.draw();
    }

    if (state.player) {
      state.player.draw();
    }

    for (const text of state.entities.floatingTexts) {
      text.draw();
    }
  }

  ctx.restore();

  requestAnimationFrame(gameTick);
}

// --- TELEMETRY TRIGGER ACTION BINDINGS ---

document.getElementById("btnDeploy").addEventListener("click", () => {
  sfx.init();
  sfx.playClick();

  document.getElementById("mainMenu").classList.remove("active");
  document.getElementById("audioRequestBanner").classList.add("hidden");

  startGameSession();
});

document.getElementById("btnGulagStart").addEventListener("click", () => {
  sfx.playClick();
  startGulagDuel();
});

document.getElementById("btnRedeploy").addEventListener("click", () => {
  sfx.playClick();
  document.getElementById("matchReportScreen").classList.remove("active");
  startGameSession();
});

document.getElementById("btnVictoryRedeploy").addEventListener("click", () => {
  sfx.playClick();
  document.getElementById("victoryScreen").classList.remove("active");
  startGameSession();
});

document.getElementById("enableAudioBtn").addEventListener("click", () => {
  sfx.init();
  document.getElementById("audioRequestBanner").classList.add("hidden");
});

document.getElementById("soundToggle").addEventListener("click", () => {
  state.audioMuted = !state.audioMuted;
  const toggleEl = document.getElementById("soundToggle");

  if (state.audioMuted) {
    sfx.enabled = false;
    toggleEl.innerText = "🔇";
    toggleEl.style.borderColor = "var(--tactical-warn)";
  } else {
    sfx.init();
    sfx.enabled = true;
    toggleEl.innerText = "🔊";
    toggleEl.style.borderColor = "var(--tactical-green-light)";
  }
});

function startGameSession() {
  state.mode = "playing";
  state.stage = 1;
  totalKills = 0;
  totalDeaths = 0;
  isLive = true;
  state.inGulag = false;

  state.player = new Player(state.arena.width / 2, state.arena.height / 2);

  state.entities.enemies = [];
  state.entities.bullets = [];
  state.entities.grenades = [];
  state.entities.particles = [];
  state.entities.floatingTexts = [];
  state.entities.crates = [];

  state.camera.x = state.player.x - canvas.width / 2;
  state.camera.y = state.player.y - canvas.height / 2;

  document.getElementById("gameHud").classList.add("active");

  startStage();
}

requestAnimationFrame(gameTick);
