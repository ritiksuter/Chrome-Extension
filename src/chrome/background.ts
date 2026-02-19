chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "JD_EXTRACTED") {
    chrome.storage.local.set({
      jobDescription: message.payload,
      updatedAt: Date.now()
    });
  }
});
