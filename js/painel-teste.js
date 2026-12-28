/* Painel para testar as animações. Só aparece em arquivo local ou localhost.
   Para publicar, remova a tag <script> no fim do index.html e este arquivo. */
(() => {
  const local = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (!local) return;

  let velocidade = 1;
  // Fica fora: animações ligadas à rolagem, que não têm velocidade própria
  const noTempo = () => document.getAnimations().filter((a) => a.timeline === document.timeline);
  const aplicar = () => noTempo().forEach((a) => a.updatePlaybackRate(velocidade));

  const painel = document.createElement('div');
  painel.setAttribute('role', 'group');
  painel.setAttribute('aria-label', 'Teste de animações');
  painel.innerHTML = `
    <style>
      .painel-teste { position: fixed; left: 16px; bottom: 16px; z-index: 99; display: flex; flex-wrap: wrap; gap: 6px; max-width: calc(100vw - 32px); padding: 8px; border-radius: 12px; background: #fff; color: #14120E; box-shadow: 0 8px 30px rgb(0 0 0 / 0.35); font: 500 14px/1 system-ui, sans-serif; }
      .painel-teste button { min-height: 36px; padding: 0 12px; border: 1px solid #CDC5B5; border-radius: 8px; background: #fff; color: inherit; cursor: pointer; }
      .painel-teste button[aria-pressed='true'] { background: #0B0A08; color: #fff; }
      .painel-teste button:focus-visible { outline: 2px solid #B07A22; outline-offset: 2px; }
    </style>
    <button type="button" data-repetir>Repetir a capa</button>
    <button type="button" data-v="1" aria-pressed="true">Normal</button>
    <button type="button" data-v="0.25" aria-pressed="false">4x mais lento</button>
    <button type="button" data-v="0.1" aria-pressed="false">10x mais lento</button>
    <button type="button" data-fechar aria-label="Fechar o painel de teste">Fechar</button>`;
  painel.className = 'painel-teste';
  document.body.append(painel);

  painel.addEventListener('click', (e) => {
    const botao = e.target.closest('button');
    if (!botao) return;
    if (botao.dataset.v) {
      velocidade = Number(botao.dataset.v);
      painel.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));
      aplicar();
    }
    if ('repetir' in botao.dataset) {
      scrollTo({ top: 0, behavior: 'instant' });
      noTempo().filter((a) => a instanceof CSSAnimation).forEach((a) => { a.cancel(); a.play(); });
      aplicar();
    }
    if ('fechar' in botao.dataset) painel.remove();
  });

  // Transições nascem depois do clique, então recebem a velocidade ao começar
  document.addEventListener('transitionrun', aplicar);
})();
