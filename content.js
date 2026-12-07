const DEFAULTS = { lineHeight: 2, enabled: true };

function apply({ lineHeight, enabled }) {
  const root = document.documentElement;
  root.style.setProperty("--cls-line-height", String(lineHeight));
  if (enabled) root.removeAttribute("data-cls-off");
  else root.setAttribute("data-cls-off", "");
}

chrome.storage.sync.get(DEFAULTS, apply);

chrome.storage.onChanged.addListener(() => chrome.storage.sync.get(DEFAULTS, apply));
