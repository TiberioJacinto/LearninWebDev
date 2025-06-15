// Atualiza o ano no rodapé automaticamente
document.getElementById('current-year').textContent = new Date().getFullYear();

// Seleção dos elementos relacionados ao menu mobile
const menuButton = document.querySelector('.mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

function openMenu() {
  menuButton.setAttribute('aria-expanded', 'true');
  mobileMenu.hidden = false;
  mobileMenu.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '0'));
  document.body.style.overflow = 'hidden'; // Evita scroll atrás do menu
}

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  mobileMenu.hidden = true;
  mobileMenu.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '-1'));
  document.body.style.overflow = ''; // Restaura scroll
}

// Alterna o estado do menu mobile com animação e foco gerenciado
menuButton.addEventListener('click', () => {
  const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
  if (isExpanded) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Fecha o menu mobile ao clicar em qualquer link
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    closeMenu();
    // Retorna o foco para o botão do menu
    menuButton.focus();
  });
});

// Fecha o menu ao pressionar a tecla ESC, oferecendo melhor acessibilidade
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

// Fecha o menu clicando fora dele (target fora do menu e botão)
document.addEventListener('click', (event) => {
  if (
    menuButton.getAttribute('aria-expanded') === 'true' &&
    !mobileMenu.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    closeMenu();
  }
});

