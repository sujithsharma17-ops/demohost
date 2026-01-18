document.getElementById('colorButton').addEventListener('click', function() {
    const colors = ['#f4f4f9', '#e1f5fe', '#fff3e0', '#f1f8e9'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
});