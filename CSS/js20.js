const alertMessages = [
    'Hello! Welcome to Interactive Web App!',
    'Button clicked successfully!',
    'JavaScript is working perfectly!',
    'Great job exploring the features!',
    'Keep clicking and have fun!'
];

const backgroundColors = [
    'AliceBlue',
    'lightpink',
    'green',
    'yellow',
    'coral',
    'gray',
    'brown',
    'orange',
    'khaki',
    'mediumblue'

];

function showAlert() {
    const randomAlert = alertMessages[Math.floor(Math.random() * alertMessages.length)];
    alert(randomAlert);
}

function toggleImage() {
    const img = document.getElementById('toggleImg');
    img.classList.toggle('hidden');
}

function changeBackgroundColor() {
    const randomColor = backgroundColors[Math.floor(Math.random() * backgroundColors.length)];
    document.body.style.background = randomColor;
}
