/* Comportamento da página. Sem dependências. */

/* ---------- Menu do celular ---------- */
const botaoMenu = document.querySelector('.topo__menu');
const menu = document.querySelector('.menu');

function alternarMenu(abrir) {
  menu.classList.toggle('aberto', abrir);
  botaoMenu.setAttribute('aria-expanded', String(abrir));
}

botaoMenu.addEventListener('click', () => alternarMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) alternarMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('aberto')) {
    alternarMenu(false);
    botaoMenu.focus();
  }
});

/* ---------- Links internos ----------
   O deslize até a seção é do CSS (scroll-behavior). Quem pediu menos movimento
   no sistema vai direto, e o conteúdo da seção surge com um fade. */
const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)');

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link || !menosMovimento.matches) return;
  const secao = document.querySelector(`section${link.hash}`);
  secao?.animate({ opacity: [0, 1] }, { duration: 300, easing: getComputedStyle(secao).getPropertyValue('--ease-out') });
});

/* ---------- Elevador ----------
   A cabine fica parada na tela (position: sticky) e mostra o andar que está
   ao lado do centro dela. Cada número tem a altura do visor, e a porcentagem
   do translateY é relativa ao rolo, que também tem essa altura: 100% = 1 andar. */
const rolo = document.querySelector('.elevador__rolo');
const cabine = document.querySelector('.elevador__cabine');
const andares = [...document.querySelectorAll('[data-andar]')];
let andarAtual = 0;

function atualizarAndar() {
  const linha = parseFloat(getComputedStyle(cabine).top) + cabine.offsetHeight / 2;
  const andar = Math.max(0, andares.findLastIndex((a) => a.getBoundingClientRect().top <= linha));
  if (andar === andarAtual) return;
  andarAtual = andar;
  rolo.style.transform = `translateY(${-andar * 100}%)`;
}

addEventListener('scroll', atualizarAndar, { passive: true });
addEventListener('resize', atualizarAndar);
atualizarAndar();
/* ---------- Depoimentos ---------- */
const falas = [...document.querySelectorAll('.fala')];
const contador = document.querySelector('.falas__contador');
let atual = 0;

function mostrarFala(indice) {
  atual = (indice + falas.length) % falas.length;
  falas.forEach((fala, i) => fala.classList.toggle('ativa', i === atual));
  contador.textContent = `${atual + 1} de ${falas.length}`;
}

document.querySelectorAll('[data-passo]').forEach((botao) => {
  botao.addEventListener('click', () => mostrarFala(atual + Number(botao.dataset.passo)));
});

/* ---------- Formulário ----------
   DEMONSTRAÇÃO: nada é enviado. Antes de publicar, envie os dados para um
   serviço de formulário ou abra o WhatsApp, e só então mostre a confirmação. */
const formulario = document.querySelector('.frase');
const enviado = document.querySelector('.enviado');

formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  formulario.hidden = true;
  enviado.hidden = false;
  enviado.focus({ preventScroll: true });
});

document.querySelector('.enviado__voltar').addEventListener('click', () => {
  enviado.hidden = true;
  formulario.hidden = false;
  formulario.elements.nome.focus();
});
