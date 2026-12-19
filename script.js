 function updateClock() {
  const now = new Date();

  document.getElementById("clock").textContent =
    now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });

  document.getElementById("date").textContent =
    now.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
}

updateClock();
setInterval(updateClock, 1000);

// App navigation
function openApp(name) {
  if (name === "Messages") {
    openMessages();
  } else if (name === "Safety Center") {
    openSafety();
  } else {
    showNotice(name + " demo selected");
  }
}

function showNotice(message) {
  const popup = document.getElementById("popup");
  popup.style.display = "block";
  popup.textContent = message;

  setTimeout(() => {
    popup.style.display = "none";
  }, 2500);
}

// Create app screen
function createScreen(title, content) {
  let screen = document.getElementById("appScreen");

  if (!screen) {
    screen = document.createElement("div");
    screen.id = "appScreen";
    document.body.appendChild(screen);
  }

  screen.innerHTML = `
    <div class="app-header">
      <button onclick="closeApp()">← Back</button>
      <h2>${title}</h2>
    </div>
    ${content}
  `;

  screen.style.display = "block";
}

function closeApp() {
  const screen = document.getElementById("appScreen");
  if (screen) screen.style.display = "none";
}

// Messages application
function openMessages() {
  createScreen("Messages", `
    <div class="message-card">
      <h3>New Message</h3>
      <p>Check your message before sending.</p>

      <textarea id="messageInput"
        placeholder="Type your message here..."></textarea>

      <button class="check-btn" onclick="checkMessage()">
        Check Safety
      </button>

      <div id="result"></div>
    </div>
  `);
}

// Basic demonstration word list
const flaggedWords = [
  "idiot",
  "stupid",
  "loser",
  "worthless"
];

function checkMessage() {
  const input = document.getElementById("messageInput");
  const result = document.getElementById("result");

  const message = input.value.toLowerCase();

  if (!message.trim()) {
    result.innerHTML = "Please type a message first.";
    return;
  }

  const found = flaggedWords.filter(word =>
    new RegExp("\\b" + word + "\\b", "i").test(message)
  );

  if (found.length > 0) {
    result.className = "warning-box";
    result.textContent =
      "⚠️ Potentially harmful language detected. Please review and edit your message.";
  } else {
    result.className = "safe-box";
    result.textContent =
      "✓ No flagged words detected in this basic check.";
  }
}

// Safety dashboard
function openSafety() {
  createScreen("Safety Dashboard", `
    <div class="message-card">
      <h3>🛡️ GenderGuard Protection</h3>
      <p>Review your digital communication.</p>
      <h3>Safety checker</h3>
      <p>Messages can be checked before sending.</p>
      <button class="check-btn"
        onclick="openMessages()">Open Messages</button>
      <p>Privacy: Demo checks run locally in this browser.</p>
    </div>
  `);
}

// Search applications
const search = document.querySelector(".search input");

if (search) {
  search.addEventListener("input", function () {
    const value = this.value.toLowerCase();

    document.querySelectorAll(".apps button").forEach(app => {
      app.style.display =
        app.textContent.toLowerCase().includes(value)
          ? "flex" : "none";
    });
  });
}
