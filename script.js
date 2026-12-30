const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const micBtn = document.getElementById("micBtn");
const statusText = document.getElementById("status");
const micStatus = document.getElementById("micStatus");
const responseBox = document.getElementById("responseBox");

let recognition;
let isListening = false;

// DISPLAY RESPONSE
function showResponse(message) {
    responseBox.textContent = message;
}

// SPEAK RESPONSE
function speak(message) {
    if (!("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

// PROCESS COMMAND
function processCommand(command) {

    const text = command.toLowerCase().trim();

    if (!text) return;

    statusText.textContent = "Processing your command...";

    let answer = "";

    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey")
    ) {
        answer = "Hello Commander! I am VYOM, your personal AI assistant. How can I help you?";
    }

    else if (
        text.includes("introduce") ||
        text.includes("about you") ||
        text.includes("who are you")
    ) {
        answer = "I am VYOM, your personal artificial intelligence assistant. I am designed to help you with information, voice commands and smart automation.";
    }

    else if (
        text.includes("time")
    ) {
        answer = "The current time is " +
            new Date().toLocaleTimeString();
    }

    else if (
        text.includes("date") ||
        text.includes("today")
    ) {
        answer = "Today's date is " +
            new Date().toLocaleDateString();
    }

    else if (
        text.includes("open google")
    ) {
        answer = "Opening Google for you, Commander.";

        window.open(
            "https://www.google.com",
            "_blank",
            "noopener,noreferrer"
        );
    }

    else if (
        text.includes("open youtube")
    ) {
        answer = "Opening YouTube.";

        window.open(
            "https://www.youtube.com",
            "_blank",
            "noopener,noreferrer"
        );
    }

    else if (
        text.includes("joke")
    ) {
        answer = "Why did the computer go to the doctor? Because it had a virus!";
    }

    else if (
        text.includes("how are you")
    ) {
        answer = "I am functioning perfectly, Commander. All my basic systems are operational.";
    }

    else if (
        text.includes("thank you") ||
        text.includes("thanks")
    ) {
        answer = "You're welcome, Commander. Always happy to assist.";
    }

    else if (
        text.includes("your name")
    ) {
        answer = "My name is VYOM. Your personal AI assistant.";
    }

    else {
        answer = "I received your command: " + command +
            ". My basic command system is working. An advanced AI connection will be added in the next development phase.";
    }

    showResponse(answer);
    speak(answer);

    statusText.textContent = "Command completed.";
}

// SEND BUTTON
sendBtn.addEventListener("click", () => {

    const command = userInput.value.trim();

    if (!command) return;

    processCommand(command);

    userInput.value = "";

});

// ENTER KEY
userInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        sendBtn.click();
    }

});

// QUICK COMMANDS
document.querySelectorAll(".quick-card").forEach(card => {

    card.addEventListener("click", () => {

        const command = card.dataset.command;

        processCommand(command);

    });

});

// VOICE RECOGNITION
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {

        isListening = true;

        micBtn.classList.add("listening");

        micStatus.textContent = "LISTENING...";

        statusText.textContent = "VYOM is listening...";

    };

    recognition.onresult = (event) => {

        const command =
            event.results[0][0].transcript;

        userInput.value = command;

        processCommand(command);

    };

    recognition.onerror = (event) => {

        statusText.textContent =
            "Microphone error: " + event.error;

        micStatus.textContent = "TRY AGAIN";

    };

    recognition.onend = () => {

        isListening = false;

        micBtn.classList.remove("listening");

        if (micStatus.textContent === "LISTENING...") {
            micStatus.textContent = "TAP TO SPEAK";
        }

    };

} else {

    micStatus.textContent =
        "VOICE RECOGNITION NOT SUPPORTED";

}

// MICROPHONE BUTTON
micBtn.addEventListener("click", () => {

    if (!recognition) {

        statusText.textContent =
            "Please use a supported browser for voice recognition.";

        return;

    }

    if (isListening) {

        recognition.stop();

    } else {

        try {

            recognition.start();

        } catch (error) {

            statusText.textContent =
                "Unable to start microphone. Please try again.";

        }

    }

});

console.log("VYOM AI initialized successfully.");