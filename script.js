const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const micBtn = document.getElementById("micBtn");
const chatBox = document.getElementById("chatBox");
const statusText = document.getElementById("status");
const micStatus = document.getElementById("micStatus");

let conversation = [];
let busy = false;

function addMessage(message, type) {
    const element = document.createElement("div");
    element.className = "message " + type;
    element.textContent = message;

    chatBox.appendChild(element);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function speak(message) {
    if (!("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "en-US";
    utterance.rate = 1;

    speechSynthesis.speak(utterance);
}

async function sendCommand(command) {
    command = command.trim();

    if (!command || busy) return;

    busy = true;
    sendBtn.disabled = true;

    addMessage(command, "user");
    userInput.value = "";

    statusText.textContent = "THINKING";

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: [
                    ...conversation,
                    { role: "user", content: command }
                ]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed");
        }

        conversation.push(
            { role: "user", content: command },
            { role: "assistant", content: data.reply }
        );

        // Keep conversation history manageable
        conversation = conversation.slice(-20);

        addMessage(data.reply, "assistant");
        speak(data.reply);

    } catch (error) {
        addMessage("VYOM ERROR: " + error.message, "assistant");
        console.error(error);

    } finally {
        busy = false;
        sendBtn.disabled = false;
        statusText.textContent = "ONLINE";
        userInput.focus();
    }
}

sendBtn.addEventListener("click", () => {
    sendCommand(userInput.value);
});

userInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        sendCommand(userInput.value);
    }
});

document.querySelectorAll("[data-command]").forEach(button => {
    button.addEventListener("click", () => {
        sendCommand(button.dataset.command);
    });
});

// Microphone
const Recognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (Recognition) {
    const recognition = new Recognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    micBtn.addEventListener("click", () => {
        try {
            recognition.start();
            micStatus.textContent = "Listening...";
        } catch (error) {
            micStatus.textContent = "Microphone is already active.";
        }
    });

    recognition.onresult = event => {
        const spokenText = event.results[0][0].transcript;
        micStatus.textContent = "Command received";
        sendCommand(spokenText);
    };

    recognition.onerror = event => {
        micStatus.textContent = "Microphone error: " + event.error;
    };

    recognition.onend = () => {
        if (micStatus.textContent === "Listening...") {
            micStatus.textContent = "Microphone ready";
        }
    };

} else {
    micBtn.disabled = true;
    micStatus.textContent =
        "Voice recognition is unavailable in this browser. Try Chrome.";
}

// Check backend
async function checkStatus() {
    try {
        const response = await fetch("/api/status");

        if (!response.ok) throw new Error("Backend offline");

        const data = await response.json();

        statusText.textContent = data.status;

    } catch (error) {
        statusText.textContent = "OFFLINE";
    }
}

checkStatus();