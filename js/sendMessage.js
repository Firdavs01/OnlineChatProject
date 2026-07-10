"use strict";

import { messageInputElement, userNameElement } from "./element.js";

const messages = new Map()

function sendMessage() {
    const text = messageInputElement.value.trim()
    const msgId = Date.now()

    const msgTime = new Date(msgId).toLocaleTimeString("ru-RU")

    const currentUserName = userNameElement.value || "Anonim"

    if (!text) return

    messages.set(msgId ,{
        time: msgTime,
        name: currentUserName,
        text: text,
    })

    messageInputElement.value = "";

}

function getMessage() {
    return Array.from(messages.values())
}

export {sendMessage, getMessage}