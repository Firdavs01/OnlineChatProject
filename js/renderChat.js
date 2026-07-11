"use strict";

import { sendMessage, getMessage } from "./sendMessage.js";
import { chatScreenelement } from "./element.js";

function renderChat() {
    const msgs = getMessage()

    console.log(msgs)
    chatScreenelement.innerHTML = msgs.map(msg => `
        <div class="message-block">
            <div class="message-actions">
                <button class="edit-btn">✏️</button>
                <button class="delete-btn" data-id="${msg.id}">🗑</button>
            </div>

            <span class="message-time">${msg.time}</span>
            <span class="message-author">${msg.name}</span>:
            <span class="message-text">${msg.text}</span>
        </div>
    `).join('');

    chatScreenelement.scrollTop = chatScreenelement.scrollHeight
}
export {renderChat}