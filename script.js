 function updateClock() {
  const now = new Date();

  document.getElementById("clock").textContent =
    now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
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

function openApp(name) {
  const popup = document.getElementById("popup");

  popup.style.display = "block";
  popup.textContent = name + " app selected.";

  setTimeout(() => {
    popup.style.display = "none";
  }, 2500);
}

const search = document.querySelector(".search input");

search.addEventListener("input", function () {
  const value = this.value.toLowerCase();

  document.querySelectorAll(".apps button").forEach(app => {
    const name = app.textContent.toLowerCase();
    app.style.display = name.includes(value) ? "flex" : "none";
  });
});
