/* =====================================================================
   CONQUISTAS: a lista de medalhas e o aviso que aparece na tela.
   Tudo fica só neste navegador (localStorage). Carregado em todas as páginas.
   ===================================================================== */
const Conquistas = (() => {
  // dentro do Counter Attack esta lista só é lida: sem avisos por cima do jogo e sem contar visita
  const SO_LER = !!window.CONQUISTAS_SO_LER;
  const ler = (chave, padrao) => { try { return Object.assign({}, padrao, JSON.parse(localStorage.getItem("placar-" + chave) || "{}")); } catch (e) { return Object.assign({}, padrao); } };
  const guardar = (chave, v) => { try { localStorage.setItem(chave, JSON.stringify(v)); } catch (e) {} };
  const vistas = () => { try { return JSON.parse(localStorage.getItem("conquistas-vistas") || "null"); } catch (e) { return null; } };

  // Devolve [{id, url, medalha, nome, como, feito, meta}]
  // o canal nasceu em 20/09/2014
  const ANIVERSARIO = { dia: 20, mes: 9, ano: 2014 };
  const diaDeFesta = (d = new Date()) => d.getDate() === ANIVERSARIO.dia && d.getMonth() + 1 === ANIVERSARIO.mes;
  // dificuldade de cada medalha (o que não está aqui é bronze)
  const OURO = "v20 vs7 vp50 xv5 tz tl3 tm500 tm1000 t50 tw11 tw12 tw13 tw14 tw15 tw16 tw17 tw18 tw19 t100 nv4 nv5 fn10 s7 s10 caw10 cak50 cah10 c30".split(" ");
  const PRATA = "v5 vE10 vs3 vp10 xv1 xp10 tw4 tw5 tw6 tw7 tw8 tw9 tl1 tm100 f3 f5 fn3 nv2 nv3 fm10 s2 s4 s11 s12 s13 c10 caw1 caf3 cab5".split(" ");

  function lista(){
    const v = ler("velha", { vitorias: 0, derrotas: 0, empates: 0, melhorSeq: 0 });
    const t = ler("troll2", { fases: 0, totalMortes: 0, mundosLimpos: 0, mortesZerado: null });
    const f = ler("fnaf", { noites: 0, melhor: 0, mortes: 0 });
    const x = ler("xadrez", { partidas: 0, vitorias: 0, empates: 0, derrotas: 0 });
    const s = ler("site", { bonequinho: 0, espiao: 0, tema: 0, surpresa: 0, dias: 0, recomecou: 0, videos: 0, retrospectiva: 0, semPostar: 0, counter: 0, vermelho: 0, trapaceiro: 0 });
    const partidas = v.vitorias + v.derrotas + v.empates, horas = Math.floor(f.melhor / 45);
    const V = "velha.html", T = "troll.html", N = "fnaf.html", X = "xadrez.html", I = "index.html";
    const L = [
      ["v1", V, "❌", "Primeira vitória", "Vença o Marcossvlm na velha", v.vitorias, 1],
      ["vE", V, "🤝", "Deu velha", "Empate uma partida contra o Marcossvlm", v.empates, 1],
      ["vE10", V, "🕊️", "Paz e amor", "Empate 10 partidas", v.empates, 10],
      ["vD", V, "🫠", "Acontece", "Perca uma partida na velha", v.derrotas, 1],
      ["v5", V, "👑", "Rei da velha", "Vença 5 partidas", v.vitorias, 5],
      ["v20", V, "💎", "Lenda da velha", "Vença 20 partidas", v.vitorias, 20],
      ["vs3", V, "🔥", "Em chamas", "Vença 3 partidas seguidas", v.melhorSeq, 3],
      ["vs7", V, "☄️", "Imparável", "Vença 7 partidas seguidas", v.melhorSeq, 7],
      ["vp10", V, "🔁", "Não desiste", "Jogue 10 partidas contra o Marcossvlm", partidas, 10],
      ["vp50", V, "♾️", "Viciado em velha", "Jogue 50 partidas", partidas, 50],

      ["x1", X, "♟️", "Abertura", "Termine uma partida de xadrez contra o Marcos Ficher", x.partidas, 1],
      ["xv1", X, "🎓", "Aluno virou mestre", "Dê xeque-mate no Marcos Ficher", x.vitorias, 1],
      ["xv5", X, "🏰", "Grande mestre", "Vença o Marcos Ficher 5 vezes", x.vitorias, 5],
      ["xe", X, "⚖️", "Ninguém passa", "Empate uma partida de xadrez", x.empates, 1],
      ["xp10", X, "🧐", "Pensador", "Termine 10 partidas de xadrez", x.partidas, 10],

      ["tm1", T, "😅", "Caiu na pegadinha", "Morra pela primeira vez no Troll", t.totalMortes, 1],
      ["t1", T, "🚪", "Achei a saída", "Passe a fase 1-1", t.fases, 1],
      ...[["🌱","Confiança zero"],["🌵","Pé de cacto"],["🧢","Cabeça dura"],["🌀","Porteiro"],["🧱","Pedreiro"],["🕶️","Olhos da mente"],["🙃","Canhoto"],["🦘","Canguru"],["🪨","Pés leves"]]
        .map(([m, n], i) => ["tw" + (i + 1), T, m, n, `Passe o mundo ${i + 1} do Troll`, t.fases, (i + 1) * 5]),
      ["t50", T, "🏆", "Venci o diabo", "Passe o mundo 10 (fase 50)", t.fases, 50],
      ...[["📚","Aprendiz"],["🌹","Jardineiro"],["🌋","Sismógrafo"],["🗝️","Chaveiro"],["🏃","Maratonista"],["🦇","Morcego"],["🪞","Espelhado"],["🤸","Acrobata"],["🏚️","Arqueólogo"]]
        .map(([m, n], i) => ["tw" + (i + 11), T, m, n, `Passe o mundo ${i + 11} do Troll`, t.fases, 55 + i * 5]),
      ["t100", T, "🐐", "Lenda absoluta", "Passe todas as 100 fases", t.fases, 100],
      ["tl1", T, "✨", "Sem cair nenhuma vez", "Passe um mundo inteiro sem morrer", t.mundosLimpos, 1],
      ["tl3", T, "🌟", "Vidente", "Passe 3 mundos sem morrer", t.mundosLimpos, 3],
      ["tm50", T, "🩹", "Ralado", "Morra 50 vezes", t.totalMortes, 50],
      ["tm100", T, "💀", "Cem tombos", "Morra 100 vezes", t.totalMortes, 100],
      ["tm500", T, "🪦", "Não aprende", "Morra 500 vezes", t.totalMortes, 500],
      ["tm1000", T, "👻", "Já é de casa", "Morra 1000 vezes", t.totalMortes, 1000],
      ["tz", T, "🎯", "Profissional", "Zere as 100 fases do Troll com menos de 500 mortes", t.mortesZerado !== null && t.mortesZerado < 500 ? 1 : 0, 1],

      ["f1", N, "🕐", "Primeira hora", "Sobreviva até 1 AM no FNABH", horas, 1],
      ["f2", N, "🕑", "Ainda vivo", "Sobreviva até 2 AM", horas, 2],
      ["f3", N, "🔦", "Metade da noite", "Sobreviva até 3 AM", horas, 3],
      ["f5", N, "😰", "Quase lá", "Sobreviva até 5 AM", horas, 5],
      ["fn1", N, "🌅", "6 AM!", "Vença uma noite", f.noites, 1],
      ["fn3", N, "🐻", "Dono do escritório", "Vença 3 noites", f.noites, 3],
      ["fn10", N, "🛡️", "Vigia profissional", "Vença 10 noites", f.noites, 10],
      // a maior noite já vencida (quem liberou a 3 antes já tinha vencido a 2)
      ...[["🌙","Fácil demais"],["🌘","Aquecimento"],["🌑","Difícil é pouco"],["🔥","Noite cruel"],["👹","Sobrevivi ao pesadelo"]]
        .map(([m, n], i) => ["nv" + (i + 1), N, m, n, `Vença a noite ${i + 1} do FNABH`, Math.max(f.venceu || 0, (f.liberada || 1) - 1), i + 1]),
      ["fm", N, "😱", "Que susto!", "Leve um susto no FNABH", f.mortes, 1],
      ["fm10", N, "🫀", "Coração forte", "Leve 10 sustos", f.mortes, 10],

      ["s1", I, "💬", "Bom de papo", "Toque 10 vezes no bonequinho do tempo sem postar", s.bonequinho, 10],
      ["s2", I, "📣", "Deixa ele em paz", "Toque 50 vezes no bonequinho", s.bonequinho, 50],
      ["s3", I, "🙈", "Achei você", "Clique no bonequinho escondido", s.espiao, 1],
      ["s4", I, "🤹", "Cócegas", "Clique 20 vezes no bonequinho escondido", s.espiao, 20],
      ["s5", I, "🌗", "Dia e noite", "Troque o tema do site", s.tema, 1],
      ["s6", "videos.html", "🎲", "Sortudo", "Use o Me surpreenda 3 vezes", s.surpresa, 3],
      ["s7", "videos.html", "🍿", "Maratona", "Use o Me surpreenda 20 vezes", s.surpresa, 20],
      ["s8", I, "🗺️", "Explorador", "Visite Vídeos, Retrospectiva, Tempo sem postar e Counter Attack", Math.min(1, s.videos) + Math.min(1, s.retrospectiva) + Math.min(1, s.semPostar) + Math.min(1, s.counter), 4],
      ["s9", I, "📅", "Voltou!", "Entre no site em 3 dias diferentes", s.dias, 3],
      ["s10", I, "❤️", "Fã de verdade", "Entre no site em 30 dias diferentes", s.dias, 30],
      ["s12", I, "🟥", "Modo vermelho", "Alguém escondido pode te contar um segredo… se for apertado X vezes", s.vermelho, 1],
      ["s13", T, "🃏", "O trapaceiro", "Vá para a fase 50", s.trapaceiro, 1],
      ["s11", "conquistas.html", "🧨", "Recomeço", "Um segredo espera por quem termina a fase 100 do Troll…", s.recomecou, 1]
    ];
    const pronta = L.map(([id, url, medalha, nome, como, feito, meta]) => ({ id, url, medalha, nome, como, feito, meta }));
    const ganhas = pronta.filter(c => c.feito >= c.meta).length;
    pronta.push({ id: "c10", url: "conquistas.html", medalha: "🎖️", nome: "Colecionador", como: "Ganhe 10 conquistas", feito: ganhas, meta: 10 });
    pronta.push({ id: "c30", url: "conquistas.html", medalha: "🏅", nome: "Caçador de medalhas", como: "Ganhe 30 conquistas", feito: ganhas, meta: 30 });
    // Counter Attack: números lidos do progresso que o próprio jogo guarda neste navegador
    const ca = ler("counter", {});
    const CA = "counter-attack.html";
    [["ca1", "🎯", "Primeira missão", "Termine uma partida no Counter Attack", "matches", 1],
     ["caw1", "🏆", "Contra-ataque", "Vença uma partida no Counter Attack", "wins", 1],
     ["caw10", "🎖️", "Veterano de guerra", "Vença 10 partidas no Counter Attack", "wins", 10],
     ["cak50", "💥", "Mira afiada", "Elimine 50 adversários no Counter Attack", "kills", 50],
     ["cah10", "🤯", "Na cabeça", "Faça 10 tiros na cabeça no Counter Attack", "headshots", 10],
     ["caf3", "🔪", "Chegou pertinho", "Elimine 3 adversários com a faca no Counter Attack", "knife_kills", 3],
     ["cab5", "💣", "Especialista em bomba", "Plante ou desarme a bomba 5 vezes no Counter Attack", "bomba", 5]
    ].forEach(([id, medalha, nome, como, campo, meta]) =>
      pronta.push({ id, url: CA, medalha, nome, como, feito: Math.max(0, (ca[campo] || 0) - (ca["z_" + campo] || 0)), meta }));
    // a última de todas: só com todas as outras
    const outras = pronta.filter(c => c.feito >= c.meta).length;
    pronta.push({ id: "platina", url: "conquistas.html", medalha: "💠", nome: "Platina", como: "Ganhe todas as outras conquistas", feito: outras, meta: pronta.length });
    // evento de aniversário do canal: vem DEPOIS da platina, então não conta para ela
    pronta.push({ id: "aniv", url: "index.html", medalha: "🎂", nome: "Parabéns, canal!", como: `Entre no site em ${String(ANIVERSARIO.dia).padStart(2, "0")}/${String(ANIVERSARIO.mes).padStart(2, "0")}, aniversário do canal (não conta para a platina)`, feito: s.aniv || 0, meta: 1 });
    pronta.forEach(c => c.raridade = c.id === "platina" ? "platina" : c.id === "aniv" ? "evento" : OURO.includes(c.id) ? "ouro" : PRATA.includes(c.id) ? "prata" : "bronze");
    return pronta;
  }

  /* ---------- prêmio da platina ---------- */
  const PREMIO = `<h2>💠 PLATINA!</h2><p>Use este código no Counter Attack: <b>Loja &gt; Roupas &gt; Camisa Platina &gt; Tenho o código</b>. No PC, também dá para só digitar na loja ou no vestiário.</p><code>platineieagoraqueroganhar</code><p>Ele te dá <b>camisa exclusiva, luva exclusiva, mochila exclusiva e spray exclusivo</b> por ter ganhado a platina no Site do Marcossvlm.</p>`;
  function festejarPlatina(){
    const d = document.createElement("div");
    d.className = "platina"; d.setAttribute("role", "dialog");
    d.innerHTML = `<div>${PREMIO}<button class="btn" type="button" style="margin-top:14px">Fechar</button></div>`;
    d.querySelector("button").onclick = () => d.remove();
    document.body.appendChild(d);
  }

  /* ---------- som da medalha: um "plim" feito na hora, sem arquivo. Dá para desligar na página de Conquistas ---------- */
  const somLigado = () => localStorage.getItem("som-conquista") !== "off";
  let audio = null;
  function prepararSom(){   // o navegador só libera som depois de um toque ou tecla
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx || SO_LER) return;
    if (!audio) audio = new Ctx();
    if (audio.state === "suspended") audio.resume().catch(() => {});
  }
  ["pointerdown", "keydown"].forEach(ev => addEventListener(ev, prepararSom, { capture: true, passive: true }));
  function plim(){
    if (!somLigado() || !audio || audio.state !== "running") return;
    [[988, 0], [1319, .09]].forEach(([nota, quando]) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + quando;
      o.type = "triangle"; o.frequency.value = nota;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .45);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .5);
    });
  }
  function trocarSom(){
    const ligar = !somLigado();
    try { localStorage.setItem("som-conquista", ligar ? "on" : "off"); } catch (e) {}
    if (ligar){ prepararSom(); setTimeout(plim, 60); }
    return ligar;
  }

  /* ---------- aviso na tela (um de cada vez, some com fade) ---------- */
  const fila = [];
  let mostrando = false;
  function proximo(){
    const c = fila.shift();
    if (!c){ mostrando = false; return; }
    mostrando = true;
    const d = document.createElement("div");
    d.className = "aviso-conquista"; d.setAttribute("role", "status");
    d.style.cssText = "position:fixed;left:50%;top:78px;transform:translate(-50%,-12px);z-index:10000;display:flex;gap:12px;align-items:center;width:max-content;max-width:92vw;padding:12px 20px;border-radius:16px;background:#fff;color:#071427;border:3px solid #ffd24a;box-shadow:0 12px 30px rgba(0,0,0,.45);font:700 1rem 'Comic Neue',Arial,sans-serif;text-align:left;cursor:pointer;opacity:0;transition:opacity .6s,transform .4s";
    const icone = document.createElement("span"); icone.style.fontSize = "2.2rem"; icone.textContent = c.medalha;
    const texto = document.createElement("span");
    texto.innerHTML = `<small style="color:#9a5b00">Conquista desbloqueada!</small><br><b style="font-size:1.2rem">${c.nome}</b>`;
    d.append(icone, texto); document.body.appendChild(d);
    const mostrar = () => { d.style.opacity = "1"; d.style.transform = "translate(-50%,0)"; };
    void d.offsetWidth; mostrar();
    plim();
    let fim = false;
    const sair = () => { if (fim) return; fim = true; d.style.opacity = "0"; setTimeout(() => { d.remove(); proximo(); }, 650); };
    d.onclick = sair; setTimeout(sair, 3500);
  }

  // Compara com o que já foi avisado e mostra só as novas
  function verificar(){
    if (SO_LER) return;
    barra();
    const ganhas = lista().filter(c => c.feito >= c.meta);
    const antes = vistas();
    if (antes === null){ guardar("conquistas-vistas", ganhas.map(c => c.id)); return; }   // primeira visita: não enche a tela
    const novas = ganhas.filter(c => !antes.includes(c.id));
    if (!novas.length) return;
    guardar("conquistas-vistas", antes.concat(novas.map(c => c.id)));
    fila.push(...novas);
    if (!mostrando) proximo();
    if (novas.some(c => c.id === "platina")) festejarPlatina();
  }

  /* ---------- levar o progresso para outro aparelho ---------- */
  const JOGOS = ["velha", "troll", "troll2", "fnaf", "xadrez", "site", "desafio", "counter"];
  const PREFIXO = "MV1-";
  function exportar(){
    const p = {};
    JOGOS.forEach(j => { const v = localStorage.getItem("placar-" + j); if (v) p[j] = JSON.parse(v); });
    return PREFIXO + btoa(JSON.stringify({ p, v: vistas() || [], c: localStorage.getItem("cor-site") === "vermelho" ? 1 : 0 }));
  }
  // Só aceita o formato que o próprio site gera. Devolve false se o código não for válido.
  function importar(codigo){
    let d;
    try {
      codigo = codigo.replace(/\s/g, "");
      if (!codigo.startsWith(PREFIXO) || codigo.length > 20000) return false;
      d = JSON.parse(atob(codigo.slice(PREFIXO.length)));
    } catch (e) { return false; }
    const objeto = o => o !== null && typeof o === "object" && !Array.isArray(o);
    const simples = v => v === null || typeof v === "boolean" || (typeof v === "number" && isFinite(v) && v >= 0) || (typeof v === "string" && v.length <= 40 && /^[\w ]*$/.test(v));
    if (!objeto(d) || !objeto(d.p) || !Array.isArray(d.v) || !d.v.every(id => typeof id === "string" && /^[a-z0-9]{1,12}$/.test(id))) return false;
    if (!Object.entries(d.p).every(([j, o]) => JOGOS.includes(j) && objeto(o) && Object.values(o).every(simples))) return false;
    JOGOS.forEach(j => d.p[j] ? guardar("placar-" + j, d.p[j]) : localStorage.removeItem("placar-" + j));
    guardar("conquistas-vistas", d.v);
    try { localStorage.setItem("cor-site", d.c ? "vermelho" : "azul"); } catch (e) {}
    return true;
  }

  /* ---------- barra "faltam X para a platina" (páginas com #barraPlatina) ---------- */
  function barra(){
    const el = document.getElementById("barraPlatina");
    if (!el) return;
    const pl = lista().find(c => c.id === "platina"), faltam = pl.meta - pl.feito;
    el.innerHTML = `<b>${faltam > 0 ? `💠 ${faltam === 1 ? "Falta 1 conquista" : `Faltam ${faltam} conquistas`} para a platina` : "💠 Você tem a platina!"}</b><div class="trilho"><div class="cheio" style="width:${Math.round(100 * pl.feito / pl.meta)}%"></div></div>`;
  }

  // Apaga todo o progresso dos jogos e as medalhas (código secreto)
  function apagarTudo(){
    // o progresso do Counter Attack fica guardado no jogo: daqui para frente conta só o que for feito a mais
    const ca = ler("counter", {}), base = {};
    CAMPOS.forEach(c => { if (ca[c]) base[c] = base["z_" + c] = ca[c]; });
    JOGOS.forEach(j => localStorage.removeItem("placar-" + j));
    localStorage.removeItem("cor-site");   // o site volta ao azul
    guardar("conquistas-vistas", []);
    guardar("placar-site", { recomecou: 1 });
    guardar("placar-counter", base);
  }

  /* ---------- progresso do Counter Attack ----------
     O jogo (mesmo endereço do site) salva o perfil no navegador. Aqui só se LÊ, nunca se grava nele. */
  const CAMPOS = ["matches", "wins", "kills", "headshots", "knife_kills", "bomba"];
  function lerPerfilDoJogo(){
    return new Promise(resolve => {
      let q;
      try { q = indexedDB.open("/userfs"); } catch (e) { return resolve(null); }
      q.onupgradeneeded = () => q.transaction.abort();   // o jogo nunca rodou aqui: não cria nada
      q.onerror = ev => { ev.preventDefault(); resolve(null); };
      q.onsuccess = () => {
        const db = q.result, fim = v => { db.close(); resolve(v); };
        try {
          const pedido = db.transaction("FILE_DATA").objectStore("FILE_DATA").get("/userfs/godot/app_userdata/Counter Attack/profile.json");
          pedido.onerror = () => fim(null);
          pedido.onsuccess = () => {
            try { fim(JSON.parse(JSON.parse(new TextDecoder().decode(pedido.result.contents)).body)); } catch (e) { fim(null); }
          };
        } catch (e) { fim(null); }
      };
    });
  }
  async function atualizarCounter(){
    const perfil = await lerPerfilDoJogo();
    if (!perfil || !perfil.stats) return;
    const st = perfil.stats, agora = Object.assign({}, st, { bomba: (st.plants || 0) + (st.defuses || 0) });
    const ca = ler("counter", {});
    let mudou = false;
    CAMPOS.forEach(c => { const v = Math.floor(Number(agora[c]) || 0); if (v > (ca[c] || 0)){ ca[c] = v; mudou = true; } });
    if (!mudou) return;
    guardar("placar-counter", ca);
    verificar();
    document.dispatchEvent(new Event("conquistas-mudou"));
  }

  /* ---------- festa de aniversário (só nas páginas com o visual do site). "?festa" no endereço mostra sem dar a medalha ---------- */
  const CODIGO_FESTA = "felizaniversariovlm";
  const temVisual = () => !SO_LER && !!document.querySelector('link[href^="css/style.css"]');   // o FNABH e o jogo não mudam
  function festejar(texto){
    let faixa = document.querySelector(".faixa-festa");
    if (faixa){ faixa.textContent = texto; return; }   // a festa já está rolando
    document.documentElement.classList.add("festa");
    faixa = document.createElement("div");
    faixa.className = "faixa-festa"; faixa.setAttribute("role", "status"); faixa.textContent = texto;
    document.body.appendChild(faixa);
    for (let i = 0; i < 60; i++){
      const c = document.createElement("span");
      c.className = "confete"; c.setAttribute("aria-hidden", "true");
      c.textContent = ["🎉", "🎊", "✨", "🎈"][i % 4];
      c.style.left = `${(i * 41) % 97}%`; c.style.animationDuration = `${5 + i % 6}s`; c.style.animationDelay = `-${(i * 13 % 60) / 10}s`;
      document.body.appendChild(c);
    }
  }
  if (temVisual() && (diaDeFesta() || /[?&]festa\b/.test(location.search))){
    const anos = new Date().getFullYear() - ANIVERSARIO.ano;
    festejar(`🎂 Hoje o canal faz ${anos} anos! Código secreto: ${CODIGO_FESTA}`);
  }
  // o código solta o confete em qualquer dia (no celular, vale escrever no campo em branco)
  let digitadoFesta = "";
  addEventListener("keydown", ev => {
    if (!ev.key || ev.key.length !== 1 || ev.target.closest?.("input, textarea, select")) return;
    digitadoFesta = (digitadoFesta + ev.key.toLowerCase()).slice(-CODIGO_FESTA.length);
    if (digitadoFesta === CODIGO_FESTA && temVisual()) festejar("🎉 Feliz aniversário, Marcossvlm!");
  });

  // Conta dias diferentes de visita e as páginas já vistas
  (function visita(){
    if (SO_LER) return;
    const antes = vistas();
    if (antes === null) verificar();
    const s = ler("site", { dias: 0, ultimoDia: "" });
    const hoje = new Date().toDateString();
    if (diaDeFesta()) s.aniv = 1;
    if (s.ultimoDia !== hoje){ s.ultimoDia = hoje; s.dias = (s.dias || 0) + 1; }
    const pagina = { "videos.html": "videos", "retrospectiva.html": "retrospectiva", "sem-postar.html": "semPostar", "counter-attack.html": "counter" }[location.pathname.split("/").pop()];
    if (pagina) s[pagina] = 1;
    // quem já estava no vermelho antes de a medalha existir também ganha
    if (localStorage.getItem("cor-site") === "vermelho" && !s.vermelho) s.vermelho = 1;
    guardar("placar-site", s);
    barra();
    setTimeout(verificar, 600);
    setTimeout(atualizarCounter, 800);
    addEventListener("pageshow", ev => { if (ev.persisted) atualizarCounter(); });
  })();

  return { lista, verificar, apagarTudo, exportar, importar, PREMIO, somLigado, trocarSom, sincronizar: atualizarCounter };
})();
window.Conquistas = Conquistas;
