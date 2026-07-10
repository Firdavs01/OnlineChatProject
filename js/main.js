"use strict";

import { sendBtnElement} from "./element.js";
import { renderChat } from "./renderChat.js";
import { sendMessage } from "./sendMessage.js";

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