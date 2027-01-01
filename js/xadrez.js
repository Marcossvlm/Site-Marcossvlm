/* =====================================================================
   XADREZ: regras completas (xeque, xeque-mate, roque, en passant, promoção),
   modo contra o computador e modo online (sem servidor, via PeerJS/WebRTC).
   Tabuleiro = lista de 64 casas. Casa 0 = canto de cima à esquerda (a8).
   Peças: "wP" = peão branco, "bK" = rei preto etc.
   ===================================================================== */
const SIMBOLO = { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" };
const VALOR = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };

function estadoInicial(){
  const b = Array(64).fill(null), fila = "RNBQKBNR";
  for (let c = 0; c < 8; c++){
    b[c] = "b" + fila[c]; b[8 + c] = "bP"; b[48 + c] = "wP"; b[56 + c] = "w" + fila[c];
  }
  return { b, vez: "w", roque: { wK: 1, wQ: 1, bK: 1, bQ: 1 }, ep: null };
}
const outra = cor => (cor === "w" ? "b" : "w");
const dentro = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

// A casa "sq" está sendo atacada por alguma peça da cor "por"?
function atacada(e, sq, por){
  const r = sq >> 3, c = sq & 7, b = e.b;
  const dp = por === "w" ? 1 : -1;                       // de onde um peão atacante viria
  for (const dc of [-1, 1]) if (dentro(r + dp, c + dc) && b[(r + dp) * 8 + c + dc] === por + "P") return true;
  for (const [dr, dc] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])
    if (dentro(r + dr, c + dc) && b[(r + dr) * 8 + c + dc] === por + "N") return true;
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++){
    if (!dr && !dc) continue;
    if (dentro(r + dr, c + dc) && b[(r + dr) * 8 + c + dc] === por + "K") return true;
    const reta = !dr || !dc;
    for (let i = 1; i < 8; i++){
      const rr = r + dr * i, cc = c + dc * i; if (!dentro(rr, cc)) break;
      const p = b[rr * 8 + cc]; if (!p) continue;
      if (p[0] === por && (p[1] === "Q" || p[1] === (reta ? "R" : "B"))) return true;
      break;
    }
  }
  return false;
}
// true quando o rei da cor "cor" ESTÁ em xeque (a casa do rei está atacada)
const emXeque = (e, cor) => atacada(e, e.b.indexOf(cor + "K"), outra(cor));

// Aplica um jogada {de, para, promo} e devolve o NOVO estado
function jogar(e, m){
  const b = e.b.slice(), p = b[m.de], cor = p[0], tipo = p[1];
  const roque = { ...e.roque }; let ep = null;
  if (tipo === "P" && m.para === e.ep) b[m.para + (cor === "w" ? 8 : -8)] = null;   // en passant
  if (tipo === "P" && Math.abs(m.para - m.de) === 16) ep = (m.de + m.para) / 2;
  if (tipo === "K" && Math.abs(m.para - m.de) === 2){                               // roque: move a torre
    const rei = m.para > m.de; const t0 = m.de - (m.de & 7) + (rei ? 7 : 0);
    b[(m.de + m.para) / 2] = b[t0]; b[t0] = null;
  }
  b[m.para] = (tipo === "P" && (m.para >> 3 === 0 || m.para >> 3 === 7)) ? cor + (m.promo || "Q") : p;
  b[m.de] = null;
  if (tipo === "K"){ roque[cor + "K"] = 0; roque[cor + "Q"] = 0; }
  [[56,"wQ"],[63,"wK"],[0,"bQ"],[7,"bK"]].forEach(([s, k]) => { if (m.de === s || m.para === s) roque[k] = 0; });
  return { b, vez: outra(e.vez), roque, ep };
}

// Todas as jogadas legais da cor da vez
function jogadas(e){
  const cor = e.vez, b = e.b, lista = [];
  const add = (de, para, promo) => lista.push({ de, para, promo });
  for (let s = 0; s < 64; s++){
    const p = b[s]; if (!p || p[0] !== cor) continue;
    const r = s >> 3, c = s & 7, t = p[1];
    const alvo = (rr, cc) => { if (!dentro(rr, cc)) return; const q = b[rr * 8 + cc]; if (!q || q[0] !== cor) add(s, rr * 8 + cc); };
    if (t === "P"){
      const d = cor === "w" ? -1 : 1, ini = cor === "w" ? 6 : 1;
      const passa = (para) => { if (para >> 3 === 0 || para >> 3 === 7) ["Q","R","B","N"].forEach(x => add(s, para, x)); else add(s, para); };
      if (dentro(r + d, c) && !b[(r + d) * 8 + c]){
        passa((r + d) * 8 + c);
        if (r === ini && !b[(r + 2 * d) * 8 + c]) add(s, (r + 2 * d) * 8 + c);
      }
      for (const dc of [-1, 1]){
        if (!dentro(r + d, c + dc)) continue;
        const para = (r + d) * 8 + c + dc, q = b[para];
        if ((q && q[0] !== cor) || para === e.ep) passa(para);
      }
    } else if (t === "N"){
      [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(([dr, dc]) => alvo(r + dr, c + dc));
    } else if (t === "K"){
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr || dc) alvo(r + dr, c + dc);
      const lin = cor === "w" ? 56 : 0, ini = lin + 4;
      if (s === ini && !atacada(e, s, outra(cor))){
        if (e.roque[cor + "K"] && !b[ini+1] && !b[ini+2] && b[ini+3] === cor + "R" && !atacada(e, ini+1, outra(cor))) add(s, ini + 2);
        if (e.roque[cor + "Q"] && !b[ini-1] && !b[ini-2] && !b[ini-3] && b[ini-4] === cor + "R" && !atacada(e, ini-1, outra(cor))) add(s, ini - 2);
      }
    } else {
      const dirs = t === "R" ? [[1,0],[-1,0],[0,1],[0,-1]] : t === "B" ? [[1,1],[1,-1],[-1,1],[-1,-1]]
        : [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
      for (const [dr, dc] of dirs) for (let i = 1; i < 8; i++){
        const rr = r + dr * i, cc = c + dc * i; if (!dentro(rr, cc)) break;
        const q = b[rr * 8 + cc];
        if (!q) add(s, rr * 8 + cc); else { if (q[0] !== cor) add(s, rr * 8 + cc); break; }
      }
    }
  }
  return lista.filter(m => !emXeque(jogar(e, m), cor));    // tira as que deixam o rei em xeque
}

function resultado(e){
  // Empate por material insuficiente: só reis, ou rei + uma peça leve (ninguém consegue dar mate)
  const resto = e.b.filter(p => p && p[1] !== "K");
  if (!resto.length || (resto.length === 1 && (resto[0][1] === "N" || resto[0][1] === "B"))) return { tipo: "material" };
  if (jogadas(e).length) return null;
  return emXeque(e, e.vez) ? { tipo: "mate", vencedor: outra(e.vez) } : { tipo: "afogamento" };
}

/* ---------- COMPUTADOR ---------- */
function avaliar(e){                     // positivo = bom para as brancas
  let v = 0;
  e.b.forEach((p, s) => {
    if (!p) return;
    const r = s >> 3, c = s & 7, centro = 3.5 - Math.max(Math.abs(r - 3.5), Math.abs(c - 3.5)) ;
    let x = VALOR[p[1]] + (p[1] === "K" ? 0 : centro * 6);
    if (p[1] === "P") x += (p[0] === "w" ? 6 - r : r - 1) * 8;      // peão avançado vale mais
    v += p[0] === "w" ? x : -x;
  });
  return v;
}
function ordenar(e, ms){   // olha capturas primeiro: a busca fica bem mais rápida
  return ms.sort((a, b) => (e.b[b.para] ? VALOR[e.b[b.para][1]] : 0) - (e.b[a.para] ? VALOR[e.b[a.para][1]] : 0));
}
function busca(e, prof, alfa, beta){
  const ms = jogadas(e);
  if (!ms.length) return emXeque(e, e.vez) ? (e.vez === "w" ? -99999 - prof : 99999 + prof) : 0;
  if (!prof) return avaliar(e);
  const max = e.vez === "w";
  let melhor = max ? -Infinity : Infinity;
  for (const m of ordenar(e, ms)){
    const v = busca(jogar(e, m), prof - 1, alfa, beta);
    if (max){ melhor = Math.max(melhor, v); alfa = Math.max(alfa, v); } else { melhor = Math.min(melhor, v); beta = Math.min(beta, v); }
    if (beta <= alfa) break;
  }
  return melhor;
}
function escolherJogada(e, nivel){
  const ms = jogadas(e);
  if (nivel === 1 && Math.random() < .4) return ms[Math.floor(Math.random() * ms.length)];   // fácil erra de propósito
  const max = e.vez === "w"; let melhor = [], nota = max ? -Infinity : Infinity;
  for (const m of ordenar(e, ms)){
    // poda alfa-beta também na raiz (o ruído é < 1, então a folga de 1 não muda a escolha, só fica mais rápido)
    const v = busca(jogar(e, m), nivel, max ? nota - 1 : -Infinity, max ? Infinity : nota + 1) + Math.random();
    if (max ? v > nota : v < nota){ nota = v; melhor = m; }
  }
  return melhor;
}

/* ---------- TELA ---------- */
let contado = null;
let e, modo, minhaCor = "w", sel = null, alvos = [], ultima = null, sala = null, fim = null, ocupado = false;
let p2p = null, conectado = false, chat = null;   // conexão online (quem é dono é brancas; quem entra é pretas)

function desenhar(){
  const tab = $("tab"); tab.innerHTML = "";
  const virar = minhaCor === "b", xeque = emXeque(e, e.vez) ? e.b.indexOf(e.vez + "K") : -1;
  for (let i = 0; i < 64; i++){
    const s = virar ? 63 - i : i, r = s >> 3, c = s & 7;
    const d = document.createElement("div");
    d.className = "casa " + ((r + c) % 2 ? "e" : "c");
    if (s === sel) d.classList.add("sel");
    if (ultima && (s === ultima.de || s === ultima.para)) d.classList.add("ult");
    if (s === xeque) d.classList.add("xeque");
    const al = alvos.find(m => m.para === s);
    if (al) d.classList.add(e.b[s] ? "captura" : "alvo");
    if (e.b[s]){
      const p = document.createElement("span");
      p.className = "peca " + (e.b[s][0] === "w" ? "b" : "p"); p.textContent = SIMBOLO[e.b[s][1]] + "\uFE0E";
      d.appendChild(p);
    }
    d.onclick = () => clicar(s);
    tab.appendChild(d);
  }
  fim = resultado(e);
  let t;
  if (fim && modo === "solo" && contado !== e){   // cada partida terminada conta uma vez
    contado = e;
    const p = Placar.ler("xadrez", { partidas: 0, vitorias: 0, empates: 0, derrotas: 0 });
    p.partidas++;
    p[fim.tipo !== "mate" ? "empates" : fim.vencedor === minhaCor ? "vitorias" : "derrotas"]++;
    Placar.salvar("xadrez", p);
  }
  if (fim) t = fim.tipo === "mate" ? `♚ Xeque-mate! ${fim.vencedor === "w" ? "Brancas" : "Pretas"} venceram 🎉`
    : fim.tipo === "material" ? "Empate: não dá mais para dar xeque-mate 🤝"
    : "Empate por afogamento 🤝";
  else if (modo === "online" && !conectado) t = "esperando o adversário entrar…";
  else if (modo === "online" && !p2p.conectado()) t = "adversário saiu";
  else t = (e.vez === minhaCor ? "Sua vez" : modo === "solo" ? C.bot.nome + " pensando… 🤔" : "Vez do adversário…") + (xeque >= 0 ? " — XEQUE!" : "");
  $("status").textContent = (modo === "online" ? `Sala ${sala} • ` : "") + t;
}

function clicar(s){
  if (fim || ocupado || e.vez !== minhaCor) return;
  const p = e.b[s];
  const opcoes = alvos.filter(x => x.para === s);
  if (opcoes.length){
    if (opcoes[0].promo) return escolherPromocao(sel, s, opcoes.map(x => x.promo));   // peão chegou na última linha
    return mover({ de: sel, para: s });
  }
  sel = p && p[0] === minhaCor ? s : null;
  alvos = sel === null ? [] : jogadas(e).filter(x => x.de === sel);
  desenhar();
}

// Quando o peão promove, deixa a pessoa escolher a peça (dama, torre, bispo ou cavalo)
const NOME_PECA = { Q: "Dama", R: "Torre", B: "Bispo", N: "Cavalo" };
function escolherPromocao(de, para, opcoes){
  const caixa = document.createElement("div");
  caixa.style.cssText = "position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px";
  const painel = document.createElement("div");
  painel.className = "card";
  painel.style.cssText = "text-align:center;max-width:420px;width:100%";
  const titulo = document.createElement("p");
  titulo.className = "sub"; titulo.textContent = "Promover o peão para:";
  const linha = document.createElement("div");
  linha.className = "linha"; linha.style.justifyContent = "center";
  opcoes.forEach(tipo => {
    const b = document.createElement("button");
    b.className = "btn"; b.textContent = SIMBOLO[tipo] + "\uFE0E " + NOME_PECA[tipo];
    b.onclick = () => { caixa.remove(); mover({ de, para, promo: tipo }); };
    linha.appendChild(b);
  });
  painel.append(titulo, linha);
  caixa.appendChild(painel);
  caixa.onclick = ev => {                                   // clicar fora cancela a promoção
    if (ev.target !== caixa) return;
    caixa.remove(); sel = null; alvos = []; desenhar();
  };
  document.body.appendChild(caixa);
}

async function mover(m){
  sel = null; alvos = [];
  if (modo === "online"){
    if (!conectado || fim || e.vez !== minhaCor) return;
    p2p.enviar({ jogada: { de: m.de, para: m.para, promo: m.promo || null } });
    aplicar(m); return;
  }
  aplicar(m);
  if (modo === "solo" && !fim) jogarBot();
}

// O bot pensa e joga depois de um instante. O timer fica guardado para o reinício poder cancelá-lo.
let timerBot = null;
function jogarBot(){
  ocupado = true;
  timerBot = setTimeout(() => {
    timerBot = null;
    aplicar(escolherJogada(e, Number($("nivel").value)));
    ocupado = false;
  }, 350);
}

/* ---------- FALAS DO BOT (Marcos Ficher) ----------
   Mostra uma frase do config (C.bot.frases) na caixa "fala".
   Troca a cada jogada, a sua e a dele (aplicar chama falar), e no início da partida.
   Nunca repete a frase anterior. */
const falarBot = criarFala($("fala"), C.bot.nome, C.bot.foto, C.bot.frases);
function falar(){ if (modo !== "online") falarBot(); }   // no online o bot fica calado

function aplicar(m){ if (!m) return; e = jogar(e, m); ultima = m; desenhar(); falar(); }   // cada jogada (sua ou do bot) troca a fala

function abrirJogo(){
  $("menu").style.display = "none"; $("jogo").style.display = "block";
  const online = modo === "online";
  $("fala").style.display = online ? "none" : "";          // no online não tem fala do bot
  $("chat").style.display = online ? "block" : "none";   // chat só na partida online
  desenhar();
}

function iniciarSolo(){
  clearTimeout(timerBot); timerBot = null; ocupado = false;     // cancela a jogada do bot de uma partida anterior
  modo = "solo"; minhaCor = $("cor").value === "b" ? "b" : "w"; e = estadoInicial(); ultima = null; sel = null; alvos = []; abrirJogo(); falar();
  // Se você joga de pretas, as brancas (bot) começam
  if (minhaCor === "b") jogarBot();
}

function comecarOnline(souDono){
  if (modo !== "online"){ modo = "online"; e = estadoInicial(); ultima = null; abrirJogo(); }
  minhaCor = souDono ? "w" : "b";
  if (!chat) chat = montarChat($("chat"), m => p2p ? p2p.enviar({ chat: m }) : false);
  desenhar();
}

async function iniciarOnline(){
  const codigo = $("sala").value.trim().replace(/[.#$\[\]\/]/g, "");
  if (!codigo) return $("sala").focus();
  if (sala) return;                                   // já está criando/entrando numa sala (evita clique duplo)
  sala = codigo; conectado = false;
  p2p = await abrirSalaOnline("marcossvlm-xadrez-", codigo, {
    aoAguardar: () => { comecarOnline(true); },
    aoConectar: souDono => { conectado = true; comecarOnline(souDono); },
    aoReceber: msg => {                                                 // chega a jogada ou uma mensagem do chat
      if (msg.chat) return chat && chat.receber(msg.chat);
      if (!msg.jogada) return;
      const m = msg.jogada;
      // Só aceita uma jogada legal de verdade (mesma casa de origem, destino e peça de promoção)
      const legal = jogadas(e).find(x => x.de === m.de && x.para === m.para && (x.promo || null) === (m.promo || null));
      if (!legal) return;
      aplicar(legal);
    },
    aoSair: () => { conectado = false; chat && chat.aviso("Adversário saiu da sala."); desenhar(); },
    aoErro: tipo => mostrarErro(document.querySelector("main"),
      tipo === "peer-unavailable" ? "Não existe sala com esse código. Peça para seu amigo criar a sala primeiro."
      : "Não consegui conectar ao jogo online. Confira a internet e tente de novo.")
  });
}

$("bSolo").onclick = iniciarSolo;
$("bOnline").onclick = iniciarOnline;
$("bNovo").onclick = () => modo === "solo" ? iniciarSolo() : alert("Reinício só no modo solo. No online, crie uma sala nova com outro código.");
$("bSair").onclick = () => location.reload();
