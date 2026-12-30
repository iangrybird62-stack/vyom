const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const responseBox = document.getElementById("responseBox");
const micBtn = document.getElementById("micBtn");
const statusText = document.getElementById("status");
const micStatus = document.getElementById("micStatus");

// Display assistant response
function showResponse(message) {
    if (responseBox) {
        responseBox.textContent = message;
    }
}

// Speak response
function speak(message) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

// Send command to Python backend
async function sendCommand(command) {
    command = command.trim();

    if (!command) {
        showResponse("Please enter something first, Commander.");
        return;
    }

    showResponse("VYOM is thinking...");

    if (statusText) statusText.textContent = "PROCESSING";

    try {
        const response = await fetch("/api/command", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ command: command })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.response || "Request failed.");
        }

        showResponse(data.response);
        speak(data.response);

    } catch (error) {
        showResponse(
            "Commander, I cannot connect to my Python backend. Please check that VYOM is running."
        );
        console.error("VYOM Error:", error);

    } finally {
        if (statusText) statusText.textContent = "ONLINE";
    }
}

// Send button
if (sendBtn) {
    sendBtn.addEventListener("click", () => {
        sendCommand(userInput.value);
    });
}

// Enter key
if (userInput) {
    userInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            sendCommand(userInput.value);
        }
    });
}

// Quick command cards
document.querySelectorAll("[data-command]").forEach(card => {
    card.addEventListener("click", () => {
        const command = card.dataset.command;
        userInput.value = command;
        sendCommand(command);
    });
});

// Microphone setup
const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition && micBtn) {
    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    micBtn.addEventListener("click", () => {
        try {
            recognition.start();

            if (micStatus) {
                micStatus.textContent = "Listening...";
            }
        } catch (error) {
            console.log("Microphone is already active.");
        }
    });

    recognition.onresult = (event) => {
        const spokenText =
            event.results[0][0].transcript;

        userInput.value = spokenText;

        if (micStatus) {
            micStatus.textContent = "Command received";
        }

        sendCommand(spokenText);
    };

    recognition.onerror = (event) => {
        console.error("Microphone error:", event.error);

        if (micStatus) {
            micStatus.textContent =
                "Microphone error: " + event.error;
        }
    };

    recognition.onend = () => {
        if (micStatus) {
            micStatus.textContent = "Microphone ready";
        }
    };

} else if (micStatus) {
    micStatus.textContent =
        "Speech recognition is not supported in this browser.";
}

// Check backend connection
async function checkVYOM() {
    try {
        const response = await fetch("/api/status");
        const data = await response.json();

        if (statusText) {
            statusText.textContent = data.status;
        }
    } catch (error) {
        if (statusText) {
            statusText.textContent = "OFFLINE";
        }
    }
}

checkVYOM();

console.log("VYOM frontend connected.");