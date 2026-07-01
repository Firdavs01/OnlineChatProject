"use strict";

import { sendMessage } from "./sendMessage.js";
import { chatScreenelement } from "./element.js";

function renderChat() {
    const msgs = sendMessage()

    chatScreenelement.innerHTML = msgs.map(msg => `
        <div class="message-block">
            <span class="message-time">${msg.time}</span>
            <span class="message-author">${msg.name}</span>:
            <span class="message-text">${msg.text}</span>
        </div>
    `).join('');

    chatScreenelement.scrollTop = chatScreenelement.scrollHeight
}
export {renderChat}