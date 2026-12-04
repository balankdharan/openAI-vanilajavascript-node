import bot from "./assets/bot.svg";
import user from "./assets/user.svg";

// Where the Express API runs. Set VITE_API_URL in client/.env to change it.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const form = document.querySelector("form");
const chatConatiner = document.querySelector("#chat_container");

let loadInterval;

function loader(element) {
  element.textContent = "";
  loadInterval = setInterval(() => {
    element.textContent += ".";
    if (element.textContent === "...") {
      element.textContent = "";
    }
  }, 300);
}

function typeText(element, text) {
  let index = 0;
  let interval = setInterval(() => {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
    } else {
      clearInterval(interval);
    }
  }, 20);
}

function generateUniqueId() {
  const timeStamp = Date.now();
  const randomNumber = Math.random();
  const hexaDecimalString = randomNumber.toString(16);
  return `id-${timeStamp}-${hexaDecimalString}`;
}

// Show text as text, so typing "<b>" doesn't turn into HTML.
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function chatStripe(isAi, value, uniqueId) {
  return `
    <div class="wrapper ${isAi && "ai"}">
      <div class="chat">
        <div class="profile">
          <img src="${isAi ? bot : user}" alt="${isAi ? "bot" : "user"}"/>
        </div>
        <div class="message" id=${uniqueId}>
          ${value}
        </div>
      </div>
    </div>
    
    `;
}

const handleSubmit = async (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const prompt = (data.get("prompt") || "").trim();
  if (!prompt) return;

  chatConatiner.innerHTML += chatStripe(false, escapeHtml(prompt));
  form.reset();

  const uniqueId = generateUniqueId();
  chatConatiner.innerHTML += chatStripe(true, "", uniqueId);

  chatConatiner.scrollTop = chatConatiner.scrollHeight;
  const messageDiv = document.getElementById(uniqueId);
  loader(messageDiv);

  let response;
  try {
    response = await fetch(`${API_URL}/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });
  } catch {
    clearInterval(loadInterval);
    messageDiv.textContent =
      "Can't reach the server. Make sure the backend is running on " + API_URL;
    return;
  }

  clearInterval(loadInterval);
  messageDiv.textContent = "";

  const result = await response.json().catch(() => ({}));
  if (response.ok) {
    typeText(messageDiv, result.bot.trim());
  } else {
    messageDiv.textContent = result.error || "Something went wrong";
  }
};

form.addEventListener("submit", handleSubmit);
form.addEventListener("keyup", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    handleSubmit(e);
  }
});
