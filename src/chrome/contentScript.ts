let lastJD = "";

const extractJD = () => {
  const text = document.body.innerText || "";

  // Avoid sending empty or duplicate JD
  if (text.length < 200 || text === lastJD) return;

  lastJD = text;

  chrome.runtime.sendMessage({
    type: "JD_EXTRACTED",
    payload: text
  });
};

// Initial extraction (first load)
extractJD();

// Observe SPA navigation & DOM changes
const observer = new MutationObserver(() => {
  extractJD();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
