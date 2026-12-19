function checkMessage() {
  const message = document
    .getElementById("message")
    .value.toLowerCase();

  const harmfulWords = [
    "idiot",
    "stupid",
    "worthless",
    "loser",
    "ugly"
  ];

  const result = document.getElementById("result");

  if (!message.trim()) {
    result.textContent = "Please enter a message.";
    return;
  }

  const detected = harmfulWords.some(word =>
    message.includes(word)
  );

  if (detected) {
    result.textContent =
      "⚠️ Warning: Potentially harmful language detected!";
  } else {
    result.textContent =
      "✓ No listed harmful words detected.";
  }
}
