const themeBtn = document.getElementById('theme-btn');
const body = document.body;

const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener('click', () => {
    const isDark = body.getAttribute('data-theme') === 'dark';

    if (isDark) {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeBtn.textContent = "🌙";
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeBtn.textContent = "☀️";
    }
});

let count = 0;
const cartCountElement = document.getElementById('cart-count');
const notification = document.getElementById('notification');

function addToCart() {
    count++;
    cartCountElement.textContent = count;

    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}
