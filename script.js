const video = document.querySelector("video");
const container = document.querySelector(".container");
const minimizeBtn = document.querySelector(".btn-minimize");

const TEXT = {
  minimize: "🗕 MINIMIZE",
  maximize: "🗖 MAXIMIZE",
};

function updateButton() {
  if (!container || !minimizeBtn) return;

  const isMinimized = container.classList.contains("minimized");
  minimizeBtn.textContent = isMinimized ? TEXT.maximize : TEXT.minimize;
}

function play() {
  if (!video) return;

  video.play()?.catch((error) => {
    console.error("Play failed:", error);
  });
}

function pause() {
  if (!video) return;
  video.pause();
}

function minimize() {
  if (!container) return;

  container.classList.toggle("minimized");
  updateButton();
}

function fullscreen() {
  if (!video) return;

  if (!document.fullscreenElement) {
    video.requestFullscreen?.() || video.webkitRequestFullscreen?.();
  } else {
    document.exitFullscreen?.() || document.webkitExitFullscreen?.();
  }
}

document.addEventListener("fullscreenchange", () => {
  console.log("Fullscreen changed");
});

document.addEventListener("DOMContentLoaded", updateButton);
