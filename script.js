function showSection(id) {
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');
}

function switchTab(category, button) {
  document.querySelectorAll('.menu-tab').forEach(btn => {
    btn.classList.remove('active');
  });

  document.querySelectorAll('.menu-category').forEach(cat => {
    cat.classList.remove('active');
  });

  button.classList.add('active');
  document.getElementById(category).classList.add('active');
}
