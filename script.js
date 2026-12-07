// Перевірка форми підписки (є лише на головній)
const subscribeForm = document.getElementById('subscribeForm');
if (subscribeForm) {
  subscribeForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('formMsg');
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk) {
      msg.className = 'form-msg err';
      msg.textContent = 'Будь ласка, вкажіть ім\'я та коректний email.';
      return;
    }
    msg.className = 'form-msg ok';
    msg.textContent = 'Дякуємо, ' + name + '! Ви підписані на новини.';
    this.reset();
  });
}

// Закривати мобільне меню після кліку по пункту
document.querySelectorAll('#navMenu .nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    const menu = document.getElementById('navMenu');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
