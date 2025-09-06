const burgerMenu2 = document.getElementById("burgerMenu2");
const menu2 = document.getElementById('menu2');
const cont3 = document.getElementById("cont3");
const menuitems = document.querySelectorAll("#menu2 li")

burgerMenu2.addEventListener('click', () => {
    const isactive = !menu2.classList.contains("menu2Active");
    menu2.classList.toggle('menu2Active');
    cont3.classList.toggle('cont3Active');
    menuitems.forEach((link, index) => {
        if(isactive) {
            setTimeout(() => link.classList.add('showlink'), index * 150);
        } else {
            setTimeout(() => link.classList.remove('showlink'), index * 150);
        }
    });
});

cont3.addEventListener('click', () => {
    menu2.classList.remove('menu2Active');
    cont3.classList.remove('cont3Active');
    menuitems.forEach((link, index) => {
        setTimeout(() => link.classList.remove('showlink'), index * 150);
    });
});