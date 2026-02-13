
const images = [
  "assets/photos/meNs2.jpeg",
  "assets/photos/meNs3.jpeg",
  "assets/photos/meNs4.jpeg",
  "assets/photos/meNs5.jpeg",
  "assets/photos/SnG1.jpeg",
  "assets/photos/S3.jpeg",
  "assets/photos/SnGRP.png",
];

let i = 0;

const img = document.getElementById("slideImg");
const count = document.getElementById("slideCount");
const hint = document.getElementById("endHint");

function render() {
  if (!img || !count || !hint) return;

  img.src = images[i];
  count.textContent = `${i + 1} / ${images.length}`;

  if (i === images.length - 1) {
    hint.textContent = "ehehehehe";
  } else {
    hint.textContent = "Scroll garnus 👇";
  }
}

const prevBtn = document.getElementById("prevSlide");
const nextBtn = document.getElementById("nextSlide");

prevBtn?.addEventListener("click", () => {
  i = (i - 1 + images.length) % images.length;
  render();
});

nextBtn?.addEventListener("click", () => {
  i = (i + 1) % images.length;
  render();
});

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") prevBtn?.click();
  if (e.key === "ArrowRight") nextBtn?.click();
});

render();



const music = document.getElementById("bgMusic");
const startBtn = document.getElementById("startMusicBtn");
const toggleBtn = document.getElementById("musicToggle");

let started = false;

function setToggleIcon() {
  if (!toggleBtn || !music) return;
  toggleBtn.textContent = music.muted ? "🔇" : "🔊";
}


startBtn?.addEventListener("click", async () => {
  if (!music) return;

  try {
    music.volume = 0.1;
    music.muted = false;
    await music.play(); 
    started = true;

    
    startBtn.style.display = "none";
    toggleBtn.hidden = false;
    setToggleIcon();
  } catch (err) {
    
    startBtn.textContent = "Tap again 💗";
  }
});


toggleBtn?.addEventListener("click", () => {
  if (!started || !music) return;

  music.muted = !music.muted;
  setToggleIcon();
});

// -------------------- "Next page" button (shows near bottom) --------------------
const nextPageLink = document.getElementById("nextPageBtn");

function updateNextPageLink() {
  if (!nextPageLink) return;

  const scrollPos = window.scrollY + window.innerHeight;
  const pageHeight = document.documentElement.scrollHeight;

  // show when within last ~250px of page
  const nearBottom = (pageHeight - scrollPos) < 250;

  nextPageLink.classList.toggle("show", nearBottom);
}

window.addEventListener("scroll", updateNextPageLink, { passive: true });
window.addEventListener("resize", updateNextPageLink);
updateNextPageLink();


