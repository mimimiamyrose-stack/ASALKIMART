// MOD: mostra a versão do jogo no cantinho do menu.
// Pra trocar o texto, mude só a linha abaixo.
window.MEGA_VERSAO = 'v12-fx';

(function () {
  var ov = document.getElementById('ov') || document.body;
  var t = document.createElement('div');
  t.textContent = window.MEGA_VERSAO;
  t.style.cssText =
    'position:fixed;right:10px;bottom:calc(8px + env(safe-area-inset-bottom,0px));' +
    'font:11px/1 monospace;letter-spacing:1px;color:#fff;opacity:.45;' +
    'pointer-events:none;z-index:6;user-select:none';
  ov.appendChild(t);
})();
