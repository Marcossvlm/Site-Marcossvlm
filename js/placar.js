/* Placar guardado só neste navegador (localStorage). Nada é enviado para fora.
   Usado pela velha, pelo troll e pelo FNAF. */
const Placar = {
  ler(jogo, padrao){
    try { return Object.assign({}, padrao, JSON.parse(localStorage.getItem("placar-" + jogo) || "{}")); }
    catch (e) { return Object.assign({}, padrao); }
  },
  salvar(jogo, dados){
    try { localStorage.setItem("placar-" + jogo, JSON.stringify(dados)); } catch (e) { /* sem espaço: o jogo continua */ }
    if (window.Conquistas) window.Conquistas.verificar();
  }
};
