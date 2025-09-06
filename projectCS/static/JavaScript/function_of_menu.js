const burgerMenu = document.getElementById("burgerMenu");
const linkButton = document.getElementById("links")
const cont2 = document.getElementById("cont2");
const body = document.body;
const menu = document.getElementById("menu");

burgerMenu.addEventListener('click', () => {
    menu.classList.toggle('open');
    cont2.classList.toggle('cont2active');
    body.classList.toggle('oopen');
});

cont2.addEventListener('click', () => {
    menu.classList.remove('open');
    cont2.classList.remove('cont2active');
    body.classList.remove('oopen');
});

linkButton.addEventListener('click', () => {
    setTimeout(() => {
        menu.classList.remove('open');
        cont2.classList.remove('cont2active');
        body.classList.remove('oopen');
    }, 350);
});



