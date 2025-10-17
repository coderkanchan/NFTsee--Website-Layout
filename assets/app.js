
const hamBurger = document.getElementById('hamBurger');

const menuList = document.getElementById('menuList');

const closeBtn = document.getElementById('closeBtn');

const bar = document.getElementsByClassName('bar');

hamBurger.addEventListener('click', () => {
    menuList.classList.toggle('active');
});

closeBtn.addEventListener('click', () => {
    menuList.classList.remove('active');
});

document.querySelectorAll('.like-icon').forEach(icon => {
    icon.addEventListener('click', () => {
        const liked = icon.classList.toggle('svg');
        const countSpan = icon.nextElementSibling;
        let count = parseInt(countSpan.textContent);

        countSpan.textContent = liked ? count + 1 : count - 1;
    });
});










