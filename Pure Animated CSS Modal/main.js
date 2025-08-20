const modal = document.querySelector('.modal');
const buttons = document.querySelectorAll('.toggleButton');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        modal.classList.toggle('open');
    });
});