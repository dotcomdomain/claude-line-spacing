const DEFAULTS = { lineHeight: 2, enabled: true };
const slider = document.getElementById("slider");
const value = document.getElementById("value");
const enabled = document.getElementById("enabled");

function render({ lineHeight, enabled: on }) {
  slider.value = lineHeight;
  value.textContent = Number(lineHeight).toFixed(1);
  enabled.checked = on;
  slider.disabled = !on;
}

chrome.storage.sync.get(DEFAULTS, render);

slider.addEventListener("input", () => {
  value.textContent = Number(slider.value).toFixed(1);
  chrome.storage.sync.set({ lineHeight: Number(slider.value) });
});

enabled.addEventListener("change", () => {
  slider.disabled = !enabled.checked;
  chrome.storage.sync.set({ enabled: enabled.checked });
});

document.getElementById("reset").addEventListener("click", () => {
  chrome.storage.sync.set(DEFAULTS, () => render(DEFAULTS));
});
