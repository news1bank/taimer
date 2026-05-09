const display = document.getElementById('display');
const btn = document.getElementById('startBtn');

btn.addEventListener('click', () => {
    let count = 100;
    btn.disabled = true;
        const timer = setInterval(() => {
        count--;
        display.innerText = count;

        if (count <= 0) {
            clearInterval(timer);
            display.innerText = "время вышло";
        }
    }, 100); 
});