// DUSTFIELD // simple canvas arena shooter
(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  // ---------- DOM ----------
  const hpFill = document.getElementById("hpFill");
  const hpText = document.getElementById("hpText");
  const ammoText = document.getElementById("ammoText");
  const reserveText = document.getElementById("reserveText");
  const reloadFlag = document.getElementById("reloadFlag");
  const roundText = document.getElementById("roundText");
  const scoreText = document.getElementById("scoreText");
  const overlay = document.getElementById("overlay");
  const ovTitle = document.getElementById("ovTitle");
  const ovBody = document.getElementById("ovBody");
  const ovBtn = document.getElementById("ovBtn");

  // ---------- constants ----------
  const MAG_SIZE = 30;
  const RESERVE_SIZE = 90;
  const PLAYER_SPEED = 230; // px/s
  const BOT_SPEED = 95;
  const BOT_HP = 100;
  const BOT_DAMAGE = 9;
  const RELOAD_MS = 1100;
  const FIRE_COOLDOWN_MS = 110;
  const BOT_FIRE_COOLDOWN_MS = 700;
  const BOTS_PER_ROUND = 3;

  const keys = Object.create(null);
  const mouse = { x: W / 2, y: H / 2, down: false };

  const player = {
    x: W / 2, y: H / 2, r: 14,
    hp: 100, maxHp: 100,
    ammo: MAG_SIZE, reserve: RESERVE_SIZE,
    reloading: false, reloadEnd: 0,
    lastShot: 0,
  };

  let bots = [];
  let bullets = [];    // player tracers (visual hitscan)
  let botBullets = []; // enemy projectiles
  let score = 0;
  let botKills = 0;
  let round = 1;
  let running = false;
  let gameOver = false;
  let lastTime = 0;

  // ---------- helpers ----------
  const rand = (a, b) => a + Math.random() * (b - a);
  const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);

  function spawnBot() {
    // spawn away from the player
    let x, y, tries = 0;
    do {
      const edge = Math.floor(rand(0, 4));
      if (edge === 0) { x = rand(40, W - 40); y = rand(40, 90); }
      else if (edge === 1) { x = rand(40, W - 40); y = rand(H - 90, H - 40); }
      else if (edge === 2) { x = rand(40, 90); y = rand(40, H - 40); }
      else { x = rand(W - 90, W - 40); y = rand(40, H - 40); }
      tries++;
    } while (dist(x, y, player.x, player.y) < 260 && tries < 40);

    return {
      x, y, r: 15,
      hp: BOT_HP,
      lastShot: 0,
      wobble: rand(0, Math.PI * 2),
      dead: false,
    };
  }

  function startRound() {
    bots = [];
    for (let i = 0; i < BOTS_PER_ROUND; i++) bots.push(spawnBot());
    player.ammo = MAG_SIZE;
    player.reserve = RESERVE_SIZE;
    player.hp = 100;
    player.reloading = false;
    player.x = W / 2;
    player.y = H / 2;
    botBullets = [];
    bullets = [];
    updateHud();
  }

  function startGame() {
    running = true;
    gameOver = false;
    score = 0;
    botKills = 0;
    round = 1;
    overlay.classList.add("hidden");
    roundText.textContent = "ROUND " + round;
    startRound();
    lastTime = performance.now();
    requestAnimationFrame(loop);
  }

  function endGame(win) {
    running = false;
    gameOver = true;
    ovTitle.textContent = win ? "ROUND CLEARED" : "YOU DIED";
    ovBody.textContent = win
      ? `Bots down: ${botKills}. Score: ${score}. Play another round?`
      : `You were eliminated with score ${score}. Try again?`;
    ovBtn.textContent = "REDEPLOY";
    overlay.classList.remove("hidden");
  }

  // ---------- input ----------
  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (["w", "a", "s", "d", "r", " "].includes(k)) e.preventDefault();
    if (k === "r") reload();
  });
  window.addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });
  window.addEventListener("blur", () => { for (const k in keys) keys[k] = false; mouse.down = false; });

  canvas.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) * (W / r.width);
    mouse.y = (e.clientY - r.top) * (H / r.height);
  });
  canvas.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    mouse.down = true;
    if (running) fire(performance.now());
  });
  window.addEventListener("mouseup", (e) => { if (e.button === 0) mouse.down = false; });
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  ovBtn.addEventListener("click", startGame);

  // ---------- actions ----------
  function reload() {
    if (!running || player.reloading) return;
    if (player.ammo >= MAG_SIZE || player.reserve <= 0) return;
    player.reloading = true;
    player.reloadEnd = performance.now() + RELOAD_MS;
    reloadFlag.classList.add("on");
  }

  function finishReload() {
    const need = MAG_SIZE - player.ammo;
    const take = Math.min(need, player.reserve);
    player.ammo += take;
    player.reserve -= take;
    player.reloading = false;
    reloadFlag.classList.remove("on");
    updateHud();
  }

  function fire(now) {
    if (player.reloading || now - player.lastShot < FIRE_COOLDOWN_MS) return;
    if (player.ammo <= 0) {
      if (player.reserve > 0) reload();
      return;
    }
    player.lastShot = now;
    player.ammo--;
    updateHud();

    // hitscan along the aim ray; find nearest bot on the ray
    const ox = player.x, oy = player.y;
    let dx = mouse.x - ox, dy = mouse.y - oy;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;

    let hit = null, hitT = Infinity;
    for (const b of bots) {
      if (b.dead) continue;
      // project bot center onto ray
      const t = (b.x - ox) * dx + (b.y - oy) * dy;
      if (t <= 0) continue;
      const px = ox + dx * t, py = oy + dy * t;
      if (dist(px, py, b.x, b.y) <= b.r + 2 && t < hitT) {
        hitT = t;
        hit = b;
      }
    }

    const endX = hit ? ox + dx * hitT : ox + dx * 1400;
    const endY = hit ? oy + dy * hitT : oy + dy * 1400;
    bullets.push({ x1: ox, y1: oy, x2: endX, y2: endY, life: 0.09 });

    if (hit) {
      hit.hp -= 34;
      if (hit.hp <= 0) {
        hit.dead = true;
        botKills++;
        score += 100;
        updateHud();
      }
    }
  }

  // ---------- update ----------
  function update(dt, now) {
    if (player.reloading && now >= player.reloadEnd) finishReload();

    // movement
    let mx = 0, my = 0;
    if (keys["w"] || keys["arrowup"]) my -= 1;
    if (keys["s"] || keys["arrowdown"]) my += 1;
    if (keys["a"] || keys["arrowleft"]) mx -= 1;
    if (keys["d"] || keys["arrowright"]) mx += 1;
    if (mx || my) {
      const l = Math.hypot(mx, my);
      player.x += (mx / l) * PLAYER_SPEED * dt;
      player.y += (my / l) * PLAYER_SPEED * dt;
    }
    player.x = Math.max(player.r, Math.min(W - player.r, player.x));
    player.y = Math.max(player.r, Math.min(H - player.r, player.y));

    // auto fire while holding
    if (mouse.down) fire(now);

    // bots
    for (const b of bots) {
      if (b.dead) continue;
      b.wobble += dt * 2;
      const ang = Math.atan2(player.y - b.y, player.x - b.x);
      const d = dist(b.x, b.y, player.x, player.y);
      if (d > 220) {
        b.x += Math.cos(ang) * BOT_SPEED * dt;
        b.y += Math.sin(ang) * BOT_SPEED * dt;
      } else {
        // strafe a bit when close
        b.x += Math.cos(ang + Math.PI / 2) * Math.sin(b.wobble) * 50 * dt;
        b.y += Math.sin(ang + Math.PI / 2) * Math.sin(b.wobble) * 50 * dt;
      }
      b.x = Math.max(b.r, Math.min(W - b.r, b.x));
      b.y = Math.max(b.r, Math.min(H - b.r, b.y));

      if (now - b.lastShot > BOT_FIRE_COOLDOWN_MS) {
        b.lastShot = now + rand(-150, 150);
        const spread = rand(-0.06, 0.06);
        botBullets.push({
          x: b.x, y: b.y,
          vx: Math.cos(ang + spread) * 300,
          vy: Math.sin(ang + spread) * 300,
          life: 3,
        });
      }
    }

    // no bots left -> next round
    if (running && bots.every((b) => b.dead)) {
      round++;
      if (round > 3) { score += 500; endGame(true); return; }
      roundText.textContent = "ROUND " + round;
      score += 150;
      startRound();
    }

    // bot bullets
    for (const bl of botBullets) {
      bl.x += bl.vx * dt;
      bl.y += bl.vy * dt;
      bl.life -= dt;
      if (dist(bl.x, bl.y, player.x, player.y) < player.r) {
        bl.life = 0;
        player.hp -= BOT_DAMAGE;
        updateHud();
        if (player.hp <= 0) {
          player.hp = 0;
          updateHud();
          endGame(false);
          return;
        }
      }
    }
    botBullets = botBullets.filter((b) => b.life > 0 && b.x > -20 && b.x < W + 20 && b.y > -20 && b.y < H + 20);

    // tracers
    for (const t of bullets) t.life -= dt;
    bullets = bullets.filter((t) => t.life > 0);
  }

  // ---------- render ----------
  function drawFloor() {
    ctx.fillStyle = "#1c1f22";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    const step = 40;
    ctx.beginPath();
    for (let x = 0; x <= W; x += step) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
    for (let y = 0; y <= H; y += step) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
    ctx.stroke();
    // arena border
    ctx.strokeStyle = "rgba(224,182,74,0.25)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, W - 2, H - 2);
  }

  function drawPlayer() {
    const ang = Math.atan2(mouse.y - player.y, mouse.x - player.x);
    ctx.save();
    ctx.translate(player.x, player.y);
    // body
    ctx.fillStyle = "#4d9de0";
    ctx.beginPath();
    ctx.arc(0, 0, player.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1b4f7a";
    ctx.lineWidth = 2;
    ctx.stroke();
    // gun
    ctx.rotate(ang);
    ctx.fillStyle = "#cfd6dc";
    ctx.fillRect(player.r - 2, -3, 20, 6);
    ctx.restore();
  }

  function drawBots(now) {
    for (const b of bots) {
      if (b.dead) continue;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.fillStyle = "#d9584a";
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#7d2419";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#2a0f0b";
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      // hp bar
      const w = 34, h = 4;
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.fillRect(-w / 2, -b.r - 12, w, h);
      ctx.fillStyle = "#ff6b6b";
      ctx.fillRect(-w / 2, -b.r - 12, w * Math.max(0, b.hp / BOT_HP), h);
      ctx.restore();
    }
  }

  function drawProjectiles() {
    ctx.lineWidth = 2;
    for (const t of bullets) {
      ctx.strokeStyle = "rgba(255, 236, 160, 0.95)";
      ctx.beginPath();
      ctx.moveTo(t.x1, t.y1);
      ctx.lineTo(t.x2, t.y2);
      ctx.stroke();
    }
    ctx.fillStyle = "#ffb347";
    for (const b of botBullets) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCrosshair() {
    const { x, y } = mouse;
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - 9, y); ctx.lineTo(x - 3, y);
    ctx.moveTo(x + 3, y); ctx.lineTo(x + 9, y);
    ctx.moveTo(x, y - 9); ctx.lineTo(x, y - 3);
    ctx.moveTo(x, y + 3); ctx.lineTo(x, y + 9);
    ctx.stroke();
    ctx.strokeStyle = "rgba(224,182,74,0.6)";
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.stroke();
  }

  function draw(now) {
    drawFloor();
    drawProjectiles();
    drawBots(now);
    drawPlayer();
    drawCrosshair();

    if (mouse.down && running) {
      ctx.fillStyle = "rgba(255,200,80,0.05)";
      ctx.fillRect(0, 0, W, H);
    }
  }

  // ---------- HUD ----------
  function updateHud() {
    const pct = Math.max(0, player.hp) / player.maxHp * 100;
    hpFill.style.width = pct + "%";
    hpFill.classList.toggle("low", pct <= 33);
    hpText.textContent = Math.max(0, Math.round(player.hp));
    ammoText.textContent = player.ammo;
    ammoText.classList.toggle("empty", player.ammo === 0);
    reserveText.textContent = player.reserve;
    scoreText.textContent = `YOU ${score} : ${botKills * 100} BOTS`;
  }

  // ---------- loop ----------
  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt, now);
    draw(now);
    if (running) requestAnimationFrame(loop);
  }

  // boot: idle render + overlay
  updateHud();
  function idle(now) {
    draw(now);
    if (!running) requestAnimationFrame(idle);
  }
  requestAnimationFrame(idle);

  // expose a tiny debug handle
  window.DUSTFIELD = { player, get bots() { return bots; }, get score() { return score; } };
})();
