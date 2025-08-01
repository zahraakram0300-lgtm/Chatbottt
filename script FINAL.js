const input = document.getElementById("user-input");
const chatbox = document.getElementById("chatbox");

// At the top of your main file
require('dotenv').config();

// Or with ES6 imports
import dotenv from 'dotenv';
dotenv.config();

// Access your variables
const apiKey = process.env.GEMINI_API_KEY;
const MODEL_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + API_KEY;

function addMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = text;
  chatbox.appendChild(msg);
  chatbox.scrollTop = chatbox.scrollHeight;
}

input.addEventListener("keypress", async function (e) {
  if (e.key === "Enter" && input.value.trim() !== "") {
    const userInput = input.value;
    addMessage("user", userInput);
    input.value = "";

    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: userInput }] }]
      })
    });

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response from Gemini.";
    addMessage("bot", reply);
  }
});
