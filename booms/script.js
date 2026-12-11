const favButtons = document.querySelectorAll('.fav-btn');

favButtons.forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.toggle('saved');
  });
});

const categoryPills = document.querySelectorAll('.category-pill');

categoryPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    categoryPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
  });
});