// script.js
// ---- Menu responsivo ----
const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');
menuToggle.addEventListener('click', function () {
  menu.classList.toggle('ativo');
  menuToggle.classList.toggle('ativo');
  document.body.style.overflow = menu.classList.contains('ativo') ? 'hidden' : '';
});
// Fecha o menu ao clicar em link
document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('ativo');
    menuToggle.classList.remove('ativo');
    document.body.style.overflow = '';
  });
});

// ---- Animação scroll reveal ----
function revelarSecao() {
  document.querySelectorAll('.animar').forEach(secao => {
    const topo = secao.getBoundingClientRect().top;
    if (topo < window.innerHeight - 90) {
      secao.classList.add('visivel');
    }
  });
}
window.addEventListener('scroll', revelarSecao);
window.addEventListener('resize', revelarSecao);
window.addEventListener('DOMContentLoaded', revelarSecao);

// ---- Navegação com scroll suave ----
document.querySelectorAll('a[href^="#"]').forEach(ancora => {
  ancora.addEventListener('click', function (e) {
    const alvo = document.querySelector(this.getAttribute('href'));
    if (alvo) {
      e.preventDefault();
      alvo.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ---- Acessibilidade: fechar menu com ESC ----
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('ativo')) {
    menu.classList.remove('ativo');
    menuToggle.classList.remove('ativo');
    document.body.style.overflow = '';
  }
});
