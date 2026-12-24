const tree = document.getElementById("tree");
const button = document.getElementById("toggle");
const song = document.getElementById("song");
const message = document.getElementById("message");
const bulbs = document.getElementById("bulbs");
const snow = document.getElementById("snow");

const colors = [
  "#fff2ad",
  "#ff6464",
  "#ffffff",
  "#ffb83e"
];

const points = [
  [153, 78], [173, 100], [136, 130],
  [187, 137], [135, 157], [163, 175],
  [100, 199], [206, 205], [125, 214],
  [160, 232], [220, 252], [78, 265],
  [105, 281], [179, 277], [243, 291],
  [55, 328], [110, 337], [170, 340],
  [260, 330]
];

// Create Christmas lights
points.forEach(([x, y], i) => {
  const bulb = document.createElementNS(
    "http://www.w3.org/2000/svg", "circle"
  );

  bulb.setAttribute("cx", x);
  bulb.setAttribute("cy", y);
  bulb.setAttribute("r", 5);
  bulb.setAttribute("class", "bulb");

  bulb.style.setProperty("--light", colors[i % colors.length]);
  bulb.style.setProperty("--delay", (i * 0.13) + "s");

  bulbs.appendChild(bulb);
});

// Turn lights and music on or off
function toggleTree() {
  const on = document.body.classList.toggle("lit");

  if (on) {
    button.textContent = "Turn off lights";
    message.textContent = "Wishing you a magical Christmas ✨";

    song.play().catch(() => {
      if (document.body.classList.contains("lit")) {
        message.textContent = "Music unavailable. Check music.mp3.";
      }
    });
  } else {
    song.pause();
    song.currentTime = 0;
    button.textContent = "Light up the tree ✨";
    message.textContent = "Light up the tree to begin.";
  }
}

button.addEventListener("click", toggleTree);
tree.addEventListener("click", toggleTree);

// Falling snowflakes
for (let i = 0; i < 55; i++) {
  const flake = document.createElement("span");

  flake.className = "snowflake";
  flake.textContent = i % 4 === 0 ? "❄" : "•";

  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = (8 + Math.random() * 15) + "px";
  flake.style.opacity = 0.35 + Math.random() * 0.65;

  const duration = 6 + Math.random() * 9;
  flake.style.animationDuration = duration + "s";
  flake.style.animationDelay = -Math.random() * duration + "s";

  snow.appendChild(flake);
}