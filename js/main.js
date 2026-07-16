"use strict";

import { sendBtnElement, editBtnElement, delBtnElement, chatScreenelement, clearAllBtnElement} from "./element.js";
import { renderChat } from "./renderChat.js";
import { clearAll, deleteMessage, editMessage, getMessage, sendMessage} from "./sendMessage.js";

renderChat()

sendBtnElement.addEventListener("click", () => {
    sendMessage()
    renderChat()
})

document.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        sendMessage()
        renderChat()
    }
})

chatScreenelement.addEventListener("click", (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const id = e.target.dataset.id
        deleteMessage(+id)
        renderChat()
    }

    if (e.target.classList.contains("edit-btn")) {
        const id = e.target.dataset.id
        editMessage(+id)
        renderChat()
    }
})

clearAllBtnElement.addEventListener("click", () => {
    if (confirm("Do you want delete all messages?")) {
        clearAll()
        renderChat()
    }
})