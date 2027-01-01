/* =====================================================================
   YOUTUBE AUTOMÁTICO: inscritos ao vivo, lista de vídeos, filtro por ano,
   "dias sem postar" e o gráfico de pausas desde 2016.
   Guarda uma cópia por alguns minutos para não gastar a cota do Google.
   ===================================================================== */
// Chamada direta à API do YouTube. A chave vem de C.youtube.apiKey (js/config.js).
// Se a chave estiver vazia, o site não busca nada e usa os números preenchidos à mão.
const YT = { base: "https://www.googleapis.com/youtube/v3/" };

async function ytPegar(rota, params){
  const limpos = {};
  Object.keys(params).forEach(k => { if (params[k] !== undefined && params[k] !== null && params[k] !== "") limpos[k] = params[k]; });
  if (!C.youtube.apiKey) throw new Error("Chave do YouTube vazia em js/config.js");
  const url = YT.base + rota + "?" + new URLSearchParams({ ...limpos, key: C.youtube.apiKey });
  const r = await fetch(url);
  if (!r.ok) throw new Error("YouTube respondeu " + r.status);
  return r.json();
}

// Dados do canal (inscritos, nome, foto, playlist de uploads)
async function ytCanal(){
  const d = await ytPegar("channels", { part: "snippet,statistics,contentDetails", id: C.youtube.channelId });
  const c = d.items && d.items[0];
  if (!c) throw new Error("Canal não encontrado");
  return {
    nome: c.snippet.title,
    foto: c.snippet.thumbnails.high.url,
    inscritos: Number(c.statistics.subscriberCount),
    uploads: c.contentDetails.relatedPlaylists.uploads
  };
}

// TODOS os vídeos do canal (pagina de 50 em 50 até o fim). Cache de 10 minutos.
// Sempre guarda a lista inteira, para qualquer página ler o mesmo cache.
async function ytVideos(uploads){
  const chave = "ytVideos";
  let guardado = null;
  try { guardado = JSON.parse(localStorage.getItem(chave) || "null"); } catch (e) { guardado = null; }   // cache corrompido = vazio
  if (guardado && Date.now() - guardado.t < 600000) return guardado.v;
  let lista = [], pagina = "";
  do {
    const d = await ytPegar("playlistItems", { part: "snippet", playlistId: uploads, maxResults: 50, pageToken: pagina });
    d.items.forEach(i => {
      const s = i.snippet;
      if (s.title === "Private video" || s.title === "Deleted video") return;
      lista.push({ id: s.resourceId.videoId, titulo: s.title, data: s.publishedAt,
        img: (s.thumbnails.medium || s.thumbnails.default || {}).url });
    });
    pagina = d.nextPageToken || "";
  } while (pagina);
  lista.sort((a, b) => new Date(b.data) - new Date(a.data));
  try { localStorage.setItem(chave, JSON.stringify({ t: Date.now(), v: lista })); } catch (e) { /* cota cheia: a lista continua valendo na memória */ }
  return lista;
}

// Vídeo de um ano anterior postado perto do dia de hoje (até "margem" dias). null = não tem.
function videoDestaEpoca(videos, margem = 10, hoje = new Date()){
  let melhor = null, menor = margem + 1;
  videos.forEach(v => {
    const d = new Date(v.data);
    for (const ano of [hoje.getFullYear() - 1, hoje.getFullYear(), hoje.getFullYear() + 1]){
      const alvo = new Date(ano, d.getMonth(), d.getDate());
      const dist = Math.abs(alvo - new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())) / 86400000;
      const anosAtras = ano - d.getFullYear();
      if (anosAtras >= 1 && dist < menor){ menor = dist; melhor = v; }
    }
  });
  return melhor;
}

// Anima um número subindo/descendo até o valor novo
function animarNumero(el, para){
  const de = Number(el.dataset.v || 0); el.dataset.v = para;
  const ini = performance.now(), dur = 1200;
  (function passo(agora){
    const t = Math.min((agora - ini) / dur, 1), e = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(de + (para - de) * e).toLocaleString("pt-BR");
    if (t < 1) requestAnimationFrame(passo);
  })(ini);
}

// Inscritos ao vivo: atualiza sozinho de tempos em tempos
async function iniciarInscritos(el, aoAtualizar){
  async function atualizar(){
    try {
      const total = (await ytCanal()).inscritos;
      animarNumero(el, total);
      if (aoAtualizar) aoAtualizar(total);
    }
    catch (e) { if (el.dataset.v === undefined) el.textContent = "—"; console.warn(e); }   // mantém o último número mostrado
  }
  atualizar(); setInterval(atualizar, C.youtube.atualizarInscritosACada * 1000);
}

// Dias inteiros desde uma data (ex.: último vídeo)
function diasDesde(data){
  return Math.max(0, Math.floor((Date.now() - new Date(data)) / 86400000));
}

// Contador de quanto tempo faz que não posta (atualiza a cada segundo).
// Se "img" for dado, o bonequinho troca conforme os dias (config.tempoSemPostar).
function iniciarSemPostar(el, dataUltimo, img, balao){
  // Falas do bonequinho: só aparecem quando tocam nele e somem depois de 3 segundos
  let faixa = null, i = 0, sumir = null;
  function falar(){
    if (!faixa || !faixa.falas || !faixa.falas.length) return;
    contarNoSite("bonequinho");
    darCombo();
    balao.textContent = faixa.falas[i++ % faixa.falas.length];
    balao.classList.add("ligado");
    clearTimeout(sumir); sumir = setTimeout(() => balao.classList.remove("ligado"), 3000);
  }
  if (img && balao) (img.closest("button") || img).onclick = falar;
  function tick(){
    let min = Math.max(0, Math.floor((Date.now() - new Date(dataUltimo)) / 60000));
    const dias = Math.floor(min / 1440); min -= dias * 1440;
    const horas = Math.floor(min / 60); min -= horas * 60;
    el.innerHTML = `<div><b>${dias}</b><span>dias</span></div><div><b>${horas}</b><span>horas</span></div><div><b>${min}</b><span>minutos</span></div>`;
    if (img) trocarPersonagem(img, personagemDoTempo(dias));
    const atual = C.tempoSemPostar.find(f => dias <= f.ate);
    if (atual && atual !== faixa){   // mudou de foto: as falas mudam junto
      faixa = atual; i = Math.floor(Math.random() * ((atual.falas || []).length || 1));
    }
  }
  tick(); setInterval(tick, 1000);
}

// Lista de vídeos com filtro por ano (e busca, se houver campo de busca).
// anoFixo = mostra só aquele ano, sem menu (a retrospectiva usa o slider).
// Usada em videos.html e na retrospectiva: mexa aqui e as duas mudam juntas.
// ano = <select>, busca = <input>, lista = onde os cartões vão, total = texto de contagem.
function montarVideos({ videos, lista, ano, busca, total, anoFixo, ordem }){
  if (ano){
    const anos = [...new Set(videos.map(v => new Date(v.data).getFullYear()))].sort((a, b) => b - a);
    ano.insertAdjacentHTML("beforeend", anos.map(a => `<option value="${a}">${a}</option>`).join(""));
    ano.onchange = mostrar;
  }
  if (busca) busca.oninput = mostrar;
  if (ordem) ordem.onchange = mostrar;
  // "Música" e "musica" são a mesma coisa na busca
  const simples = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function mostrar(){
    const palavras = busca ? simples(busca.value).split(/\s+/).filter(Boolean) : [];
    const escolhido = anoFixo != null ? anoFixo : (ano ? ano.value : "");
    lista.innerHTML = "";
    const achados = videos.filter(v =>
      palavras.every(p => simples(v.titulo).includes(p)) &&
      (!escolhido || new Date(v.data).getFullYear() === Number(escolhido)));
    if (ordem && ordem.value === "antigos") achados.reverse();
    achados.forEach(v => lista.appendChild(cartaoVideo(v)));
    if (!achados.length){
      const aviso = document.createElement("p"); aviso.className = "msg"; aviso.textContent = "Nenhum vídeo encontrado. Tente outra palavra ou outro ano.";
      lista.appendChild(aviso);
    }
    if (total) total.textContent = achados.length + " vídeos" + (escolhido ? " em " + escolhido : "");
    animarEntrada(lista);
  }
  mostrar();
}

// Gráfico de tempo sem postar. ano = um ano (ex.: 2016 a 2016); ano null = desde o primeiro vídeo.
// Cada barra = quantos dias se passaram desde o vídeo anterior, até o vídeo daquele período.
// Amarela = a maior pausa. Laranja = dias desde o último vídeo (quando o período chega até hoje).
function graficoSemPostar(videos, el, ano){
  if (!videos || !videos.length){ el.textContent = "Ainda não há vídeos para mostrar."; return; }
  const ordem = [...videos].sort((a, b) => new Date(a.data) - new Date(b.data));
  const agora = new Date(), anoAtual = agora.getFullYear();
  const total = ano == null;
  const ini = total ? new Date(ordem[0].data) : new Date(ano, 0, 1);
  const fim = total || ano === anoAtual ? agora : new Date(ano + 1, 0, 1);
  const barras = [];
  for (let i = 1; i < ordem.length; i++){
    const d = new Date(ordem[i].data);
    if (!total && d.getFullYear() !== ano) continue;
    barras.push({ x: d, dias: (d - new Date(ordem[i - 1].data)) / 86400000, titulo: ordem[i].titulo });
  }
  if (!barras.length){ el.textContent = total ? "Ainda não há pausas para mostrar." : `Nenhuma pausa para mostrar em ${ano}.`; return; }
  const ultimo = ordem.length ? new Date(ordem[ordem.length - 1].data) : null;
  const atual = (total || ano === anoAtual) && ultimo ? (agora - ultimo) / 86400000 : null;
  const maior = barras.reduce((m, b) => b.dias > m.dias ? b : m, barras[0]);
  const media = barras.reduce((s, b) => s + b.dias, 0) / barras.length;

  const W = 1000, H = 300, pad = { l: 46, r: 16, t: 18, b: 34 };
  const span = Math.max(1, fim - ini);
  const xDe = d => pad.l + (d - ini) / span * (W - pad.l - pad.r);
  const yMax = Math.max(maior.dias, atual || 0, 1);
  const yDe = d => H - pad.b - d / yMax * (H - pad.t - pad.b);
  const larg = Math.max(3, (W - pad.l - pad.r) / Math.max(barras.length, 1) * 0.6);

  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de dias sem postar" style="width:100%;height:auto">`;
  // meses no eixo
  const marcas = [];
  for (let a = ini.getFullYear(); a <= fim.getFullYear(); a++){
    for (let m = 0; m < 12; m += total ? 3 : 1) marcas.push(new Date(a, m, 1));
  }
  marcas.forEach(d => {
    if (d < ini || d > fim) return;
    const x = xDe(d);
    svg += `<line x1="${x}" x2="${x}" y1="${pad.t}" y2="${H - pad.b}" style="stroke:var(--borda)"/>`;
    svg += `<text x="${x + 4}" y="${H - 10}" style="fill:var(--suave)" font-size="13">${total ? d.getFullYear() : d.toLocaleDateString("pt-BR", { month: "short" })}</text>`;
  });
  [0, Math.round(yMax / 2), Math.round(yMax)].forEach(v => {
    svg += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${yDe(v)}" y2="${yDe(v)}" style="stroke:var(--borda)"/>`;
    svg += `<text x="${pad.l - 8}" y="${yDe(v) + 5}" style="fill:var(--suave)" font-size="13" text-anchor="end">${v}</text>`;
  });
  barras.forEach(b => {
    const x = xDe(b.x), y = yDe(b.dias);
    svg += `<rect x="${x - larg / 2}" y="${y}" width="${larg}" height="${H - pad.b - y}" fill="${b.dias === maior.dias ? "#ffd24a" : "#5aa9ff"}"><title>${Math.round(b.dias)} dias antes de: ${b.titulo.replace(/[<>&"]/g, "")}</title></rect>`;
  });
  if (atual != null){
    svg += `<rect x="${xDe(fim) - 4}" y="${yDe(atual)}" width="8" height="${H - pad.b - yDe(atual)}" fill="#ff7a3d"><title>Dias desde o último vídeo: ${Math.round(atual)}</title></rect>`;
  }
  svg += `</svg>`;

  const stats = atual != null
    ? `<div><b>${Math.round(atual)}</b><span>dias desde o último vídeo</span></div>`
    : `<div><b>${barras.length + 1}</b><span>vídeos${total ? "" : " em " + ano}</span></div>`;
  el.innerHTML = `
    <div class="semPostarStats">
      ${stats}
      <div><b>${Math.round(maior.dias)}</b><span>maior pausa (${maior.x.toLocaleDateString("pt-BR")})</span></div>
      <div><b>${Math.round(media)}</b><span>média entre vídeos</span></div>
    </div>${svg}
    <p class="sub" style="margin-top:8px">Amarela = maior pausa. Cada barra é a pausa até um vídeo do período.${atual != null ? " Laranja = pausa de agora." : ""}</p>`;
}

function cartaoVideo(v){
  const data = new Date(v.data).toLocaleDateString("pt-BR");
  const a = document.createElement("a");
  a.className = "card video revelar"; a.target = "_blank"; a.rel = "noopener";
  a.href = "https://www.youtube.com/watch?v=" + v.id;
  const thumb = document.createElement("div"); thumb.className = "thumb";
  const img = document.createElement("img");
  img.loading = "lazy"; img.src = v.img; img.alt = "";
  thumb.append(img);
  const t = document.createElement("h3"); t.textContent = v.titulo;   // textContent = seguro contra código malicioso
  a.append(thumb, t); a.insertAdjacentHTML("beforeend", `<small>${data}</small>`);   // data = texto formatado pelo toLocaleDateString, não vem do YouTube
  return a;
}
