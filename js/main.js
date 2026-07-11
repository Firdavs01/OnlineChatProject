"use strict";

import { sendBtnElement, editBtnElement, delBtnElement, chatScreenelement} from "./element.js";
import { renderChat } from "./renderChat.js";
import { deleteMessage, getMessage, sendMessage } from "./sendMessage.js";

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
})

chatScreenelement.addEventListener("click", (e) => {
    console.log(e.target);
    console.log(e.target.dataset);
    console.log(e.target.outerHTML);

    if (e.target.classList.contains("delete-btn")) {
        const id = Number(e.target.dataset.id);

        console.log(id);

        deleteMessage(id);
        renderChat();
    }
});