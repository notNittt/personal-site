const layer = document.querySelector(".sparkles");

function sparkle(x, y) {
  const s = document.createElement("div");
  s.style.position = "absolute";
  s.style.left = `${x}px`;
  s.style.top = `${y}px`;
  s.style.width = "8px";
  s.style.height = "8px";
  s.style.borderRadius = "999px";
  s.style.background = "rgba(255,255,255,0.95)";
  s.style.boxShadow = "0 0 14px rgba(255, 120, 160, 0.9)";
  s.style.transform = "translate(-50%, -50%) scale(1)";
  s.style.transition = "transform 520ms ease, opacity 520ms ease";
  layer.appendChild(s);

  requestAnimationFrame(() => {
    const dx = (Math.random() - 0.5) * 90;
    const dy = (Math.random() - 0.5) * 90;
    s.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0)`;
    s.style.opacity = "0";
  });

  setTimeout(() => s.remove(), 540);
}

window.addEventListener("click", (e) => {
  // Avoid sparkles when clicking links/buttons (keeps it clean)
  if (e.target.closest("a, button")) return;

  for (let i = 0; i < 10; i++) sparkle(e.clientX, e.clientY);
});

// -------------------- MAYBE PAGE MUSIC --------------------
(function () {
  const music = document.getElementById("bgmusicmaybe");
  const startBtn = document.getElementById("startMusicBtn");
  const toggleBtn = document.getElementById("musicToggle");

  // If we are not on maybe.html, exit safely
  if (!music || !startBtn || !toggleBtn) return;

  let started = false;

  function setIcon() {
    toggleBtn.textContent = music.muted ? "🔇" : "🔊";
  }

  // Start music only when user clicks the start button
  startBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      music.volume = 0.25;   // change this anytime (0.0 to 1.0)
      music.muted = false;

      await music.play();    // works on iPad/Mac because it's inside a click
      started = true;

      startBtn.style.display = "none";
      toggleBtn.hidden = false;
      setIcon();
    } catch (err) {
      startBtn.textContent = "Tap again 💗";
      console.log("Maybe audio error:", err);
    }
  });

  // Mute / unmute after started
  toggleBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!started) return;

    music.muted = !music.muted;
    setIcon();
  });
})();

// ------------------ NAI HEARTBREAK GENERATOR ------------------
(function () {
  const container = document.querySelector(".nai-mode .heartbreak-bg");
  if (!container) return;

  const COUNT = 30; // change this number for more/less hearts

  for (let i = 0; i < COUNT; i++) {
    const heart = document.createElement("span");
    heart.textContent = "💔";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDelay = Math.random() * 10 + "s";
    heart.style.fontSize = (20 + Math.random() * 30) + "px";
    heart.style.opacity = 0.1 + Math.random() * 0.25;

    container.appendChild(heart);
  }
})();
