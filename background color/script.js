const btn = document.getElementById('btn');
const body = document.body; // More direct access to the body element
const colors = ["red", "green", "blue", "yellow", "pink"];

btn.addEventListener('click', () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    body.style.backgroundColor = randomColor; // Change body background color
});
