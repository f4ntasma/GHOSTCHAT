const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");

// Agregar mensaje con clases de burbuja
function addMessage(sender, message) {
  const messageElement = document.createElement("div");
  messageElement.classList.add("message");
  messageElement.classList.add(sender === "Tú" ? "user" : "bot");
  messageElement.innerHTML = `<strong>${sender}:</strong> ${message}`;
  chatBox.appendChild(messageElement);
  chatBox.scrollTop = chatBox.scrollHeight;
}

sendButton.addEventListener("click", () => {
  const message = userInput.value.trim();
  if (message) {
    addMessage("Tú", message);
    userInput.value = "";

    setTimeout(() => {
      addMessage("Nayheli", "¡Hola! Esta sección está en desarrollo. Si deseas ver más contacta al +51 929411405 para obtener un mejor estilo, más optimizado y con más detalles.");
    }, 1000);
  }
});

userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendButton.click();
  }
});
