// Types out each ".typing" line one character at a time and stops
// exactly when the text ends (no blank typing).
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".typing").forEach((el) => {
  if (reduceMotion) return;

  const text = el.textContent.trim();

  // Keep the line's height so the page does not jump while typing
  el.style.minHeight = el.offsetHeight + "px";
  el.textContent = "";

  let i = 0;
  function typeNext() {
    i++;
    el.textContent = text.slice(0, i);
    if (i < text.length) {
      setTimeout(typeNext, 50);
    } else {
      el.classList.add("typing-done"); // cursor blinks a few times, then hides
    }
  }

  setTimeout(typeNext, 250);
});
