"use strict";

import { messageInputElement, userNameElement } from "./element.js";

let messages;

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
    console.log("Ищем id:", id);

     messages.forEach(msg => {
        console.log(msg.id, typeof msg.id);
     });

    console.log("Тип id:", typeof id);
    
    messages = messages.filter(msg => msg.id !== id)

    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
}

function getMessage() {
    return messages
}


export {sendMessage, getMessage, deleteMessage}