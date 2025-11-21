function extractText() {
  return document.body.innerText;
}

chrome.runtime.sendMessage({
  type: "PAGE_TEXT",
  text: extractText()
});
