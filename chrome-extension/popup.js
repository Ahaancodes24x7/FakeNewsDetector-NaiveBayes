chrome.storage.local.get("results", ({results}) => {
  const div = document.getElementById("output");

  if (!results || results.length === 0) {
    div.innerText = "No fake news detected.";
    return;
  }

  div.innerHTML = "<b>Fake sentences detected:</b><br><br>";

  results.forEach(r => {
    div.innerHTML += `<div style="margin-bottom: 12px;">
      <b>${Math.round(r.score * 100)}% fake:</b> ${r.sentence}
    </div>`;
  });
});
