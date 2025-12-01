// import "./message-list/message-list";


// import { processData } from "./heavy";

const worker = new Worker('src/worker.js');
worker.postMessage('Hello, worker!');

worker.onmessage = function (/** @type {{ data: any; }} */ event) {
  console.log('Message from worker:', event.data);
};

let timerElement = document.getElementById("timer");

let timer = 0;
setInterval(() => {
    if(timerElement){
        timerElement.textContent = `Timer: ${timer++} seconds`;
        timerElement.style.backgroundColor = 'green';
    }
}, 1000);


const button = document.querySelector('button');
    const colorBox = document.getElementById('colorBox');
    if(button && colorBox){
    button.addEventListener('click', () => {
        const randomColor = `#${Math.floor(Math.random()*16777215).toString(16)}`;
        colorBox.style.backgroundColor = randomColor;
    });
}


// processData('sadasd')