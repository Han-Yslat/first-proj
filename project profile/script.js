// Modal functionality for gallery + Who Am I pics
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const caption = document.getElementById("caption");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".gallery-item").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
    caption.textContent = img.alt;
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Fade-in animation for cards when scrolling
const cards = document.querySelectorAll(".card");

function showCardsOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < triggerBottom) {
      card.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showCardsOnScroll);
window.addEventListener("load", showCardsOnScroll);

// Troll dark mode toggle
const toggleBtn = document.getElementById("darkToggle");
let trollClicks = 0;

toggleBtn.addEventListener("click", () => {
  trollClicks++;

  if (trollClicks < 3) {
    // Move button randomly
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 50);
    toggleBtn.style.left = `${x}px`;
    toggleBtn.style.top = `${y}px`;
  } else {
    // Toggle dark mode after 3 clicks
    document.body.classList.toggle("dark");
    // Reset button back to corner
    toggleBtn.style.left = "20px";
    toggleBtn.style.top = "20px";
    trollClicks = 0; // reset counter
  }
});

// Anime character peek
const peeker = document.querySelector(".peeking-character");

setInterval(() => {
  peeker.classList.toggle("show");
}, 3000); // every 5 seconds

// ====================
// Background Music Toggle
// ====================
const musicToggle = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");
let isPlaying = false;

musicToggle.addEventListener("click", async () => {
  try {
    if (!isPlaying) {
      await bgMusic.play(); // start music
      musicToggle.textContent = "⏸ Pause Music";
      musicToggle.setAttribute("aria-pressed", "true");
      isPlaying = true;
    } else {
      bgMusic.pause(); // pause music
      musicToggle.textContent = "🎵 Play Music";
      musicToggle.setAttribute("aria-pressed", "false");
      isPlaying = false;
    }
  } catch (err) {
    console.error("Audio play failed:", err);
    alert("Cannot play audio — check if file exists or browser blocked autoplay.");
  }
});

// Optional: set default volume
bgMusic.volume = 0.7;


