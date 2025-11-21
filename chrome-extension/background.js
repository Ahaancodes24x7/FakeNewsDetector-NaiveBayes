const API_URL = "http://127.0.0.1:5000/predict";

chrome.runtime.onMessage.addListener(async (msg, sender) => {
  if (msg.type === "PAGE_TEXT") {
    const text = msg.text;
    const sentences = text.split(/(?<=[.!?])\s+/);

    const results = [];

    for (let s of sentences) {
      if (s.length < 50) continue;

      const resp = await fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({text: s})
      });

      const data = await resp.json();

      if (data.prediction === "FAKE") {
        results.push({sentence: s, score: data.probabilities.FAKE});
      }
    }

    chrome.storage.local.set({results});
  }
});
