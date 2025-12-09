
function changeContent() {
    const contentDiv = document.getElementById('content');
    
        const messages = [
        " JavaScript: ‘Relax! Main hoon asynchronous… tum nahi samjhoge!’",
        
        " Promise: ‘Pakka result dunga… par thoda wait karo!’",
        " Callback: ‘Main tabhi aaunga jab bulaya jayega!’",
        " setTimeout: ‘Thoda ruk… dramatic entry karta hoon!’",

        " Event Listener: ‘Click hua? Chalo kaam shuru!’",
        
        " Async/Await: ‘Bas thoda sa patience chahiye, bro!’",
        
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    contentDiv.innerHTML = randomMessage;
    contentDiv.style.color = '#28a745';
}


function resetContent() {
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = 'Hello World!';
    contentDiv.style.color = '#333';
}

