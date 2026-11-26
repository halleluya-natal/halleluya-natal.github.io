const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-nav');
if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
}
const copyButton = document.querySelector('#copyPix');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const key = document.querySelector('#pixKey').textContent.trim();
    const feedback = document.querySelector('#copyFeedback');
    if (key === 'INSIRA-A-CHAVE-PIX-AQUI') {
      feedback.textContent = 'Insira a chave PIX oficial antes de publicar.';
      return;
    }
    try {
      await navigator.clipboard.writeText(key);
      feedback.textContent = 'Chave PIX copiada!';
    } catch {
      feedback.textContent = 'Não foi possível copiar automaticamente. Selecione e copie a chave.';
    }
  });
}
