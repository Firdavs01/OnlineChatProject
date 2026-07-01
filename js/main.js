"use strict";

import { sendBtnElement } from "./element.js";
import { renderChat } from "./renderChat.js";

sendBtnElement.addEventListener("click", () => {
    renderChat()
})

document.addEventListener("keydown", e => {
    if (e.key === "Enter") renderChat()
})