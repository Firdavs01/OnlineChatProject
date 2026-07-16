"use strict";

import { messageInputElement, userNameElement } from "./element.js";

let messages;
let editingId = null

const STORAGE_KEY = "chat"

function loadMessage() {
    const savedDatas = localStorage.getItem(STORAGE_KEY) 
    
    if (savedDatas) {
        messages = JSON.parse(savedDatas)
    } else {
        messages = []
    }
}

loadMessage()

function sendMessage() {
    const text = messageInputElement.value.trim()

    const currentUserName = userNameElement.value || "Anonim"
    const msgTime = new Date().toLocaleTimeString("ru-RU")

    if (!text) return

    if (editingId !== null) {

        const message = messages.find(msg => msg.id === editingId)

        if (!message) return

        message.text = text

        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))

        editingId = null

        messageInputElement.value = ''

        return
    }

    messages.push({
        id: Date.now(),
        time: msgTime,
        name: currentUserName,
        text: text,
    })

    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    messageInputElement.value = "";
    console.log(messages)
}

function deleteMessage(id) {
    messages = messages.filter(msg => msg.id !== id)

    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
}

function editMessage(id) {
    const message = messages.find(msg => msg.id === id)

    
    if (!message) return;

    messageInputElement.value = message.text
    editingId = id
}

function getMessage() {
    return messages
}

function clearAll() {
    messages = []
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
}

export {sendMessage, getMessage, deleteMessage, editMessage, clearAll}