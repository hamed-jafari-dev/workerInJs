import contacts from "./data.json";
import template from "./message-list.html?raw";

const messageList = document.createElement("div");

messageList.className = "message-list";

contacts.forEach((entry) => {
  const element = document.createElement("div");
  element.className = "message";

  element.innerHTML = template;

  element.querySelector(".title").innerHTML = entry.title;
  element.querySelector(".desc").innerHTML = entry.desc;

  messageList.appendChild(element);
});

document.body.appendChild(messageList);
