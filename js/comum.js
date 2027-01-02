/* =====================================================================
   CÓDIGO COMPARTILHADO: roda em TODAS as páginas.
   Monta a barra azul, o rodapé, a música, os personagens e as animações.
   ===================================================================== */
const C = window.CONFIG;

/* ---------- TEMA CLARO / ESCURO (lembra a escolha neste navegador) ---------- */
function aplicarTema(tema){
  document.documentElement.dataset.tema = tema;
  const b = document.getElementById("temaBtn");
  if (b){
    b.textContent = tema === "claro" ? "🌙" : "☀️";
    b.title = tema === "claro" ? "Usar modo escuro" : "Usar modo claro";
    b.setAttribute("aria-label", b.title);
  }
}
let temaAtual = "escuro";
try { if (localStorage.getItem("tema") === "claro") temaAtual = "claro"; } catch (e) {}
aplicarTema(temaAtual);   // antes de montar a página, para não piscar

/* ---------- CÓDIGO SECRETO DA COR ----------
   Digitando o código em qualquer página do site, o azul vira vermelho. Digitando de novo, volta. */
const CODIGO_COR = "penseiqueacordovlmeravermelha";
const pintar = vermelho => {
  document.documentElement.classList.toggle("vermelho", vermelho);
  document.dispatchEvent(new Event("cor-mudou"));
};
const corSalva = () => { try { return localStorage.getItem("cor-site") === "vermelho"; } catch (e) { return false; } };
pintar(corSalva());
let digitadoCor = "";
addEventListener("keydown", ev => {
  if (ev.key.length !== 1 || ev.target.closest?.("input, textarea, select")) return;   // escrevendo num campo não conta
  digitadoCor = (digitadoCor + ev.key.toLowerCase()).slice(-CODIGO_COR.length);
  if (digitadoCor !== CODIGO_COR) return;
  digitadoCor = "";
  const vermelho = !document.documentElement.classList.contains("vermelho");
  try { localStorage.setItem("cor-site", vermelho ? "vermelho" : "azul"); } catch (e) {}
  pintar(vermelho);
  if (vermelho) contarNoSite("vermelho");
});
addEventListener("pageshow", () => pintar(corSalva()));   // ao voltar com o botão do navegador

/* ---------- CAMPO DE CÓDIGO NO CELULAR ----------
   Celular não tem teclado solto: o que for escrito no campo em branco vale como se fosse digitado na página. */
const CODIGOS_DE_TECLADO = [CODIGO_COR, "eujacompleteias50fases", "queroperdermeusave", "felizaniversariovlm"];
for (const tipo of ["keydown", "keyup"]) document.addEventListener(tipo, ev => {
  if (ev.target.closest?.(".codigo-celular")) ev.stopPropagation();   // escrever no campo não mexe no jogo
});
document.addEventListener("input", ev => {
  if (!ev.target.closest?.(".codigo-celular")) return;
  const texto = ev.target.value.toLowerCase().replace(/\s/g, "");
  const codigo = CODIGOS_DE_TECLADO.find(c => texto.endsWith(c));
  if (!codigo) return;
  ev.target.value = ""; ev.target.blur();
  for (const key of codigo) dispatchEvent(new KeyboardEvent("keydown", { key }));
});

/* ---------- CONTADORES PARA AS CONQUISTAS (só neste navegador) ---------- */
function contarNoSite(chave){
  try {
    const d = JSON.parse(localStorage.getItem("placar-site") || "{}");
    d[chave] = (d[chave] || 0) + 1;
    localStorage.setItem("placar-site", JSON.stringify(d));
    if (window.Conquistas) window.Conquistas.verificar();
  } catch (e) { /* sem espaço: o site continua */ }
}

/* ---------- COMBO: cliques rápidos nos bonecos ---------- */
const COMBO_NOMES = [[100, "DEUS DO CLIQUE!"], [60, "DIVINO!"], [40, "INSANO!"], [25, "BRUTAL!"], [15, "SINISTRO!"], [8, "IRADO!"], [3, "BOA!"], [2, ""]];
let comboN = 0, comboTimer = 0, comboEl = null;
function darCombo(){
  comboN++;
  const atual = comboN;
  clearTimeout(comboTimer);
  if (comboN < 2){   // um clique só não é combo: aparece a partir do segundo seguido
    comboTimer = setTimeout(() => { comboN = 0; }, 1600);
    return atual;
  }
  if (!comboEl){
    comboEl = document.createElement("div");
    comboEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(comboEl);
  }
  comboEl.className = "combo" + (comboN >= 40 ? " divino" : comboN >= 15 ? " forte" : "");
  comboEl.innerHTML = `<b>COMBO ${comboN}x</b><span>${COMBO_NOMES.find(c => comboN >= c[0])[1]}</span><i></i>`;
  void comboEl.offsetWidth;                       // reinicia a animação a cada clique
  comboEl.classList.add("ligado", "bate");
  comboTimer = setTimeout(() => { comboN = 0; comboEl.classList.remove("ligado"); }, 1600);   // parou de clicar: acabou o combo
  return atual;
}

/* ---------- PERSONAGEM ---------- */
// Caminho da imagem número n (1 até total). Ex: personagem/marcossvlm3.png
function caminhoPersonagem(n){
  const p = C.personagem;
  return p.pasta + p.prefixo + n + p.extensao;
}
const aleatorio = () => 1 + Math.floor(Math.random() * C.personagem.total);

// Se a imagem não existir, mostra um bonequinho no lugar (o site nunca quebra)
const RESERVA = "midia/reserva.png";

// Qualquer <img class="marcos" data-n="3"> vira o personagem 3. Use data-n="random" para sortear.
function ativarPersonagens(raiz = document){
  raiz.querySelectorAll("img.marcos").forEach(img => {
    if (img.dataset.pronto) return;
    img.dataset.pronto = 1;
    const n = img.dataset.n === "random" || !img.dataset.n ? aleatorio() : img.dataset.n;
    img.alt = "Marcossvlm";
    img.onerror = () => { img.onerror = null; img.src = RESERVA; };
    img.src = caminhoPersonagem(n);
  });
}

// Troca o personagem de uma imagem já existente (só mexe se mudou de número)
function trocarPersonagem(img, n){
  if (img.dataset.n === String(n)) return;
  img.dataset.n = n;
  img.onerror = () => { img.onerror = null; img.src = RESERVA; };
  img.src = caminhoPersonagem(n);
}

// Quantos dias sem postar -> qual personagem (faixas em config.tempoSemPostar)
function personagemDoTempo(dias){
  const faixa = C.tempoSemPostar.find(f => dias <= f.ate);
  return faixa ? faixa.personagem : 1;
}

/* ---------- BARRA AZUL + RODAPÉ ---------- */
function montarLayout(){
  const atual = location.pathname.split("/").pop() || "index.html";
  const links = C.menu.map(([t, url, junto = []]) =>
    `<li><a href="${url}" class="${atual === url || junto.includes(atual) ? "ativo" : ""}">${t}</a></li>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `
    <nav class="nav" id="nav">
      <a class="logo" href="index.html"><img class="marcos" data-n="2"> ${C.nomeDoSite}</a>
      <button class="tema-btn" id="corBtn" type="button" title="Voltar para o azul" aria-label="Voltar para o azul">🔵</button>
      <button class="tema-btn" id="temaBtn" type="button"></button>
      <button class="menu-btn" id="menuBtn" aria-label="Abrir menu">☰</button>
      <ul id="menuLista">${links}</ul>
    </nav>`);
  document.body.insertAdjacentHTML("beforeend", `
    <footer>Site do ${C.nomeDoSite}</footer>
    <button class="musica-btn" id="musicaBtn" title="Música">🔇</button>
    <div class="espiando" title="Clica em mim 👋"><img class="marcos parado" data-n="1" alt=""><img class="marcos com-mouse" data-n="6" alt=""></div>`);
  aplicarTema(temaAtual);
  // só aparece no site vermelho; depois de voltar ao azul, o vermelho só volta com o código
  document.getElementById("corBtn").onclick = () => {
    try { localStorage.setItem("cor-site", "azul"); } catch (e) {}
    pintar(false);
  };
  document.getElementById("temaBtn").onclick = () => {
    temaAtual = temaAtual === "claro" ? "escuro" : "claro";
    contarNoSite("tema");
    try { localStorage.setItem("tema", temaAtual); } catch (e) {}
    aplicarTema(temaAtual);
  };
  const lista = document.getElementById("menuLista");
  document.getElementById("menuBtn").onclick = () => lista.classList.toggle("aberto");
  lista.onclick = e => e.target.tagName === "A" && lista.classList.remove("aberto");

  // Clicar no bonequinho escondido: aparece uma frase aleatória num balão
  const espiao = document.querySelector(".espiando");
  let balao = null, sumir = 0;
  espiao.onclick = () => {
    contarNoSite("espiao");
    const combo = darCombo();
    const f = C.escondido.frases;
    // no combo 100x, ou a cada 100 cliques somando todas as visitas, ele entrega o código secreto
    let cliques = 0;
    try { cliques = JSON.parse(localStorage.getItem("placar-site") || "{}").espiao || 0; } catch (e) {}
    const segredo = combo % 100 === 0 || (cliques > 0 && cliques % 100 === 0);
    if (!balao){ balao = document.createElement("div"); balao.className = "balao"; document.body.appendChild(balao); }
    balao.textContent = segredo ? `OK OK, o código secreto é "${CODIGO_COR}". Agora me deixe em paz!` : f[Math.floor(Math.random() * f.length)];
    balao.style.overflowWrap = "anywhere";   // o código é uma palavra enorme
    balao.style.maxWidth = segredo ? "min(380px, 90vw)" : "";   // balão largo para o código não quebrar
    balao.classList.add("ligado");
    clearTimeout(sumir); sumir = setTimeout(() => balao.classList.remove("ligado"), segredo ? 12000 : 2600);   // o segredo fica mais tempo
  };

  // Barra some ao descer a página e volta ao subir
  let ultimo = 0; const nav = document.getElementById("nav");
  addEventListener("scroll", () => {
    const y = scrollY;
    nav.classList.toggle("escondida", y > ultimo && y > 160);
    ultimo = y;
  }, { passive: true });
}

/* ---------- MÚSICA (começa quando a pessoa clica; lembra a escolha) ---------- */
function montarMusica(){
  const audio = new Audio();
  audio.preload = "none";                 // não baixa os 8 MB da música só por abrir a página
  audio.src = C.musica.arquivo;
  audio.loop = true; audio.volume = C.musica.volume;
  const btn = document.getElementById("musicaBtn");
  const quer = () => localStorage.getItem("musica") !== "off";
  const atualizar = () => btn.textContent = audio.paused ? "🔇" : "🔊";
  audio.currentTime = Number(sessionStorage.getItem("musicaTempo") || 0);
  const tocar = () => audio.play().then(atualizar).catch(() => {});
  btn.onclick = () => {
    if (audio.paused) { localStorage.setItem("musica", "on"); tocar(); }
    else { localStorage.setItem("musica", "off"); audio.pause(); atualizar(); }
  };
  // Os navegadores só deixam tocar depois de um clique, então esperamos o primeiro
  if (quer()) addEventListener("pointerdown", tocar, { once: true });
  addEventListener("pagehide", () => sessionStorage.setItem("musicaTempo", audio.currentTime));
}

/* ---------- ANIMAÇÃO AO ROLAR ---------- */
const observador = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visivel"); observador.unobserve(e.target); }
}), { threshold: .12 });
function animarEntrada(raiz = document){
  raiz.querySelectorAll(".revelar:not(.visivel)").forEach((el, i) => {
    el.style.transitionDelay = Math.min(i % 8, 7) * 70 + "ms";
    observador.observe(el);
  });
}

/* ---------- JOGO ONLINE SEM SERVIDOR (PeerJS / WebRTC) ----------
   Quem cria a sala vira o "dono". Quem entra com o mesmo código conecta direto nele.
   Só 2 jogadores por sala. Os dois precisam estar com a página aberta ao mesmo tempo.
   O serviço público gratuito do PeerJS só apresenta os dois; as jogadas vão direto entre os navegadores.
   Nada é gravado em banco. Se o dono fechar a página, a sala acaba. */
function carregarScript(src){
  return new Promise((ok, erro) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = erro; document.head.appendChild(s); });
}
const PEERJS_CDN = "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js";
async function abrirSalaOnline(prefixo, codigo, cb){
  // cb: aoAguardar() (dono criou a sala), aoConectar(souDono), aoReceber(msg), aoSair(), aoErro(tipo)
  if (!window.Peer) await carregarScript(PEERJS_CDN);
  const id = (prefixo + codigo).toLowerCase();
  let peer, conn = null, dono = false;
  const ligar = c => {
    conn = c;
    c.on("open", () => cb.aoConectar(dono));
    c.on("data", msg => cb.aoReceber(msg));
    c.on("close", () => { conn = null; cb.aoSair(); });
  };
  const comoConvidado = () => {
    peer = new Peer();
    peer.on("open", () => { dono = false; ligar(peer.connect(id, { reliable: true })); });
    peer.on("error", e => cb.aoErro(e.type));
  };
  const comoDono = () => {
    peer = new Peer(id);
    peer.on("open", () => { dono = true; cb.aoAguardar(); });
    peer.on("connection", c => { if (conn) return c.close(); ligar(c); });   // sala cheia: recusa o terceiro
    peer.on("error", e => {
      if (e.type === "unavailable-id"){ peer.destroy(); comoConvidado(); }   // a sala já existe: entra como convidado
      else cb.aoErro(e.type);
    });
  };
  comoDono();
  return {
    enviar: msg => { if (!(conn && conn.open)) return false; conn.send(msg); return true; },
    conectado: () => !!(conn && conn.open),
    sair: () => { if (peer) peer.destroy(); }
  };
}

/* ---------- CHAT DA PARTIDA ONLINE (xadrez e velha usam o mesmo) ----------
   Pede só um nick (guardado no navegador) e aceita qualquer texto. Vai pela mesma conexão da partida.
   Não é gravado: some quando a página fecha. Texto é mostrado como texto puro, nunca como HTML. */
function montarChat(raiz, enviar){
  raiz.innerHTML = "";
  raiz.classList.add("chat");
  const msgs = document.createElement("div"); msgs.className = "chat-msgs";
  const nick = document.createElement("input"); nick.placeholder = "Seu nick"; nick.maxLength = 20; nick.value = localStorage.chatNick || "";
  const txt = document.createElement("input"); txt.placeholder = "Escreva qualquer coisa…";
  const btn = document.createElement("button"); btn.className = "btn sec"; btn.textContent = "Enviar";
  const form = document.createElement("div"); form.className = "chat-form";
  form.append(nick, txt, btn);
  raiz.append(msgs, form);
  const linha = (autor, texto, classe) => {
    const d = document.createElement("div"); d.className = "chat-linha " + (classe || "");
    const b = document.createElement("b"); b.textContent = autor ? autor + ": " : "";
    const s = document.createElement("span"); s.textContent = texto;
    d.append(b, s); msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  };
  const enviarMsg = () => {
    const n = nick.value.trim(), t = txt.value.trim();
    if (!n) return nick.focus();          // nick é obrigatório
    if (!t) return;
    localStorage.chatNick = n;
    if (!enviar({ nick: n, texto: t })) return linha("", "Sem conexão com o adversário: a mensagem não foi enviada.", "chat-sistema");
    linha(n, t, "eu"); txt.value = "";
  };
  btn.onclick = enviarMsg;
  txt.onkeydown = ev => { if (ev.key === "Enter") enviarMsg(); };
  return {
    receber: m => linha(m.nick, m.texto, ""),
    aviso: t => linha("", t, "chat-sistema")
  };
}

/* ---------- FALA DO PERSONAGEM (balão) ----------
   Usado pelo xadrez (Marcos Ficher) e pela velha (Marcossvlm). Mostra uma frase da lista,
   sem repetir a anterior. Texto como texto puro. */
function criarFala(el, nome, foto, frases){
  let ultima = -1;
  return function falar(){
    if (!el || !frases || !frases.length) return;
    let i; do { i = Math.floor(Math.random() * frases.length); } while (frases.length > 1 && i === ultima);
    ultima = i;
    const img = document.createElement("img"); img.src = foto; img.alt = ""; img.className = "fala-foto";
    const b = document.createElement("b"); b.textContent = nome + ": ";
    const corpo = document.createElement("div"); corpo.append(b, "“" + frases[i] + "”");
    el.replaceChildren(img, corpo);
    el.classList.remove("nova"); void el.offsetWidth; el.classList.add("nova");
  };
}

/* ---------- Utilidades ---------- */
const $ = id => document.getElementById(id);
const meuId = () => localStorage.meuId || (localStorage.meuId = Math.random().toString(36).slice(2, 10));
// Mostra a tela de erro amigável (usada quando algo falha)
function mostrarErro(onde, texto){
  onde.innerHTML = `<div class="centro"><div class="confuso"><img class="marcos" data-n="5"></div><h2>Ops! Algo deu errado 😵‍💫</h2><p class="sub">${texto || "Tenta de novo daqui a pouco."}</p><button class="btn" onclick="location.reload()">Tentar de novo</button></div>`;
  ativarPersonagens(onde);
}

document.addEventListener("DOMContentLoaded", () => {
  montarLayout(); montarMusica(); ativarPersonagens(); animarEntrada();
});
