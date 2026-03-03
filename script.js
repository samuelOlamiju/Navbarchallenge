// The Listeners

const menu = document.getElementById('menu');
const links = document.getElementById('links')

// Toggling, toggling😊
menu.addEventListener('click', () => {
    links.classList.toggle('open');
});
