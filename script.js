
const ideas = [
  "Build your own 3D game 🎮",
  "Create an AI chatbot 🤖",
  "Design a futuristic city 🌆",
  "Learn JavaScript 💻",
  "Create a music playlist 🎧",
  "Start a YouTube channel 📹",
  "Explore the universe 🌌",
  "Build your own website 🚀",
  "Create a digital art gallery 🎨",
  "Invent a new game mode 🏆"
];

const quotes = [
  "Dream big. Start small. Act now.",
  "Your future is created by what you do today.",
  "Never stop learning.",
  "Great things take time.",
  "Believe in your own journey.",
  "Make today count."
];

function updateClock() {
  const now = new Date();

  document.getElementById("clock").textContent =
    now.toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: true
    });
}

function generateIdea() {
  const randomIndex = Math.floor(
    Math.random() * ideas.length
  );

  document.getElementById("result").textContent =
    ideas[randomIndex];
}

function newQuote() {
  const randomIndex = Math.floor(
    Math.random() * quotes.length
  );

  document.getElementById("quote").textContent =
    '"' + quotes[randomIndex] + '"';
}

document.getElementById("generateBtn")
  .addEventListener("click", generateIdea);

document.getElementById("quoteBtn")
  .addEventListener("click", newQuote);

updateClock();
setInterval(updateClock, 1000);
