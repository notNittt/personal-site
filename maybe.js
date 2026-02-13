const music = document.getElementById("bgmusicmaybe");
const startBtn = document.getElementById("startmusicBtnmaybe");
const toggleBtn = document.getElementById("musicTogglemaybe");

let started = false;

function setToggleIcon() {
  if (!toggleBtn || !music) return;
  toggleBtn.textContent = music.muted ? "🔇" : "🔊";
}

async function start() {
  if (!music) return;

  // In case an overlay is blocking clicks (common)
  const overlay = document.getElementById("musicOverlay");
  if (overlay) overlay.remove();

  try {
    music.volume = 0.001;   
    music.muted = false;
    await music.play();

    started = true;

    if (startBtn) startBtn.style.display = "none";
    if (toggleBtn) toggleBtn.hidden = false;
    setToggleIcon();
  } catch (err) {
    if (startBtn) startBtn.textContent = "Tap again 💗";
    console.log("Audio error:", err);
  }
}

startBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  start();
});

toggleBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  if (!started || !music) return;

  music.muted = !music.muted;
  setToggleIcon();
});
