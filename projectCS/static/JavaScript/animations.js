const textinfo = document.getElementById("textinfo");
const textinfo1 = document.getElementById("textinfo1");
const textinfo2 = document.getElementById("textinfo2");
const webh1 = document.getElementById("webh1");
const aih1 = document.getElementById("aih1");
const uxuih1 = document.getElementById("uxuih1");
const webdevo = document.getElementById("webdevo");
const aidevo = document.getElementById("aidevo");
const uxui = document.getElementById("uxui");
const imgcollege = document.getElementById("imgcollege");

window.addEventListener('load', () => {
    webdevo.style.top = '0px';
    webdevo.style.opacity = '1';
    setTimeout(() => {
        aidevo.style.top = '0px';
        aidevo.style.opacity = '1';
    }, 200);
    setTimeout(() => {
        uxui.style.top = '0px';
        uxui.style.opacity = '1';
    }, 400);

    textinfo.style.transform = 'translateY(0px)';
    textinfo.style.opacity = '1';
    setTimeout(() => {
        textinfo1.style.transform = 'translateY(0px)';
        textinfo1.style.opacity = '1';
    }, 200);
    setTimeout(() => {
        textinfo2.style.transform = 'translateY(0px)';
        textinfo2.style.opacity = '1';
    }, 400);
    setTimeout(() => {
        uxuih1.style.transform = 'translateY(0px)';
        uxuih1.style.opacity = '1';
    }, 600);
    setTimeout(() => {
        aih1.style.transform = 'translateY(0px)';
        aih1.style.opacity = '1';
    }, 800);
    setTimeout(() => {
        webh1.style.transform = 'translateY(0px)';
        webh1.style.opacity = '1';
    }, 1000);
});