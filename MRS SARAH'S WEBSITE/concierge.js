(function () {
  const widgetHTML = `
    <button type="button" id="sw-chat-toggle">✨ Ask Concierge</button>
    <div id="sw-chat-box" class="sw-hidden">
      <div class="sw-chat-header">
        <strong>SarahWyte AI Concierge</strong>
        <button type="button" id="sw-chat-close" aria-label="Close Chat">&times;</button>
      </div>
      <div id="sw-chat-messages">
        <div class="sw-msg sw-bot">Welcome to SarahWyte Luxury! Ask me anything about styling, custom Ankara sizing, our Calabar studio, or global delivery.</div>
      </div>
      <div class="sw-quick-nav">
        <a href="collection.html">Collection</a>
        <a href="aboutus.html">Our Story</a>
        <a href="contactus.html">Book Fitting</a>
      </div>
      <form id="sw-chat-form">
        <input type="text" id="sw-chat-input" placeholder="Ask a fashion or brand question..." required>
        <button type="submit">Send</button>
      </form>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", widgetHTML);

  const toggleBtn = document.getElementById("sw-chat-toggle");
  const chatBox = document.getElementById("sw-chat-box");
  const closeBtn = document.getElementById("sw-chat-close");
  const chatForm = document.getElementById("sw-chat-form");
  const chatInput = document.getElementById("sw-chat-input");
  const messagesEl = document.getElementById("sw-chat-messages");

  toggleBtn.addEventListener("click", () => chatBox.classList.toggle("sw-hidden"));
  closeBtn.addEventListener("click", () => chatBox.classList.add("sw-hidden"));

  function addMessage(text, sender) {
    const div = document.createElement("div");
    div.className = "sw-msg " + (sender === "user" ? "sw-user" : "sw-bot");
    div.textContent = text;

    if (sender === "bot") {
      div.innerHTML = div.innerHTML
        .replace(/collection\.html/g, '<a href="collection.html">View Collection</a>')
        .replace(/aboutus\.html/g, '<a href="aboutus.html">About Us</a>')
        .replace(/contactus\.html/g, '<a href="contactus.html">Contact Us</a>');
    }

    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  chatForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const userText = chatInput.value.trim();
    if (!userText) return;

    addMessage(userText, "user");
    chatInput.value = "";
    const typingBubble = addMessage("Thinking...", "bot");
``
    try {
      const res = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText })
      });
      const data = await res.json();
      typingBubble.remove();
      addMessage(data.reply, "bot");
    } catch (err) {
      typingBubble.innerHTML = 'For instant styling help, explore <a href="collection.html">View Collection</a> or chat on <a href="https://wa.me" target="_blank" rel="noopener">WhatsApp</a>.';
    }
  });
})();
