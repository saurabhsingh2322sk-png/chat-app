
const socket = io();

const messages = document.getElementById("messages");
const input = document.getElementById("msg");

socket.on("chat-message", (msg) => {
    const div = document.createElement("div");
    div.classList.add("message");
    div.textContent = msg;

    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
});

function sendMessage() {

    const message = input.value.trim();

    if(message === "") return;

    socket.emit("chat-message", message);

    input.value = "";
}