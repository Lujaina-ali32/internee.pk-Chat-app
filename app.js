const chatBox = document.getElementById("chatBox");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const helpBtn = document.getElementById("helpBtn");
const clearBtn = document.getElementById("clearBtn");
const themeBtn = document.getElementById("themeBtn");
const commandsPanel = document.getElementById("commandsPanel");

let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];
messages.forEach(m => addMessage(m.text, m.type, m.time, false));

helpBtn.onclick = () => {
  commandsPanel.style.display =
    commandsPanel.style.display === "flex" ? "none" : "flex";
  helpBtn.textContent =
    commandsPanel.style.display === "flex" ? "Hide" : "Help";
};

themeBtn.onclick = () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark")
    ? "🌙 Dark"
    : "🌞 Light";
};

clearBtn.onclick = () => {
  localStorage.removeItem("chatMessages");
  chatBox.innerHTML = "";
  addMessage("🧹 Chat history cleared!", "received", getTime());
};

sendBtn.onclick = sendMessage;
input.addEventListener("keypress", e => e.key === "Enter" && sendMessage());

commandsPanel.querySelectorAll("span").forEach(cmd => cmd.onclick = () => {
  input.value = cmd.textContent;
  sendMessage();
});

function sendMessage() {
  const text = input.value.trim();
  if (!text) return;
  const time = getTime();
  addMessage(text, "sent", time);
  saveMessage(text, "sent", time);
  input.value = "";

  const typing = document.createElement("div");
  typing.classList.add("typing-indicator");
  typing.innerHTML = `<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>`;
  chatBox.appendChild(typing);
  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(() => {
    typing.remove();
    const reply = getBotReply(text);
    const botTime = getTime();
    addMessage(reply, "received", botTime);
    saveMessage(reply, "received", botTime);
  }, 1000);
}

function addMessage(text, type, time = "", scroll = true) {
  const msg = document.createElement("div");
  msg.classList.add("message", type);
  msg.innerHTML = `<div>${text}</div>${time ? `<div class="timestamp">${time}</div>` : ""}`;
  chatBox.appendChild(msg);
  if(scroll) chatBox.scrollTop = chatBox.scrollHeight;
}

function saveMessage(text, type, time) {
  messages.push({text, type, time});
  localStorage.setItem("chatMessages", JSON.stringify(messages));
}

function getTime() {
  const d = new Date();
  return d.toLocaleTimeString([], {hour: "2-digit", minute:"2-digit"});
}

function getBotReply(msg) {
  msg = msg.toLowerCase();
  if(msg.includes("hello") || msg.includes("hi")) return "Hello! How can I help you today?";
  if(msg.includes("how are you")) return "I'm doing great! What about you?";
  if(msg.includes("time")) return "Current time is " + getTime();
  if(msg.includes("name")) return "I am Nova AI!";
  if(msg.includes("bye")) return "Goodbye! Have a nice day!";
  return "🤔 I didn't understand that. Try 'Help' for commands.";
}