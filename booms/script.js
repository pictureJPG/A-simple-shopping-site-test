const favButtons = document.querySelectorAll('.fav-btn');

favButtons.forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.toggle('saved');
  });
});