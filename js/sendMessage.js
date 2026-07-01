"use strict";

import { messageInputElement, userNameElement } from "./element.js";

const map = new Map()

function sendMessage() {
    const text = messageInputElement.value
    const msgId = Date.now()

    const msgTime = new Date(msgId).toLocaleTimeString("ru-RU")

    const currentUserName = userNameElement.value || "Anonim"

    if (!text) {
        return Array.from(map.values())
    }

    map.set(msgId ,{
        time: msgTime,
        name: currentUserName,
        text: text,
    })

    messageInputElement.value = "";

    return Array.from(map.values())
}

export {sendMessage}