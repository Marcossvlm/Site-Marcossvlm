/* =====================================================================
   TROLL: a física, as armadilhas e as 50 fases (10 mundos de 5).
   Aqui não tem desenho nem teclado, só as regras. O troll.html desenha.

   Peças de uma fase:
     chao(x, largura)        chão
     bloco(x, y, w, h)       plataforma ou parede
     espinho(x, base, w)     mata ao encostar
     teto(x, base, w)        espinho virado para baixo
     esmaga(x, y, w, h)      bloco que mata enquanto se mexe; parado, vira plataforma
     porta(x, base)          a saída
     falsa(x, base)          porta de mentira
     mola(x, base)           joga para o alto
     inverte(x)              quem passa por ali troca esquerda com direita
     fantasma(x, y, w, h)    parece chão, mas não é
     isca(x, base, w)        parece espinho, mas não faz nada

   O que a peça faz quando a armadilha dispara:
     some(gatilho, atraso)                 desaparece
     surge(gatilho, atraso)                aparece (antes disso não existe)
     move(gatilho, dx, dy, velocidade, atraso)
   Gatilho: em(x) = quando o jogador passa por x; area(x, y, w, h); "pisa" = quando sobe na peça.
   ===================================================================== */
const TrollJogo = (() => {
  const W = 640, H = 360, CHAO = 320;

  const chao = (x, w, o) => ({ t: "chao", x, y: CHAO, w, h: 40, ...o });
  const bloco = (x, y, w, h = 14, o) => ({ t: "chao", x, y, w, h, ...o });
  const espinho = (x, base = CHAO, w = 28, o) => ({ t: "espinho", x, y: base - 14, w, h: 14, ...o });
  const teto = (x, base, w = 28, o) => ({ t: "espinho", virado: true, x, y: base, w, h: 14, ...o });
  const esmaga = (x, y, w = 40, h = 40, o) => ({ t: "esmaga", x, y, w, h, ...o });
  const porta = (x, base = CHAO, o) => ({ t: "porta", x, y: base - 40, w: 22, h: 40, ...o });
  const falsa = (x, base = CHAO, o) => ({ t: "falsa", x, y: base - 40, w: 22, h: 40, ...o });
  const mola = (x, base = CHAO, o) => ({ t: "mola", x, y: base - 10, w: 30, h: 10, ...o });
  const inverte = (x, o) => ({ t: "inverte", x, y: 0, w: 12, h: H, ...o });
  const fantasma = (x, y = CHAO, w = 60, h = 40, o) => ({ t: "fantasma", x, y, w, h, ...o });
  const isca = (x, base = CHAO, w = 28) => ({ t: "isca", x, y: base - 14, w, h: 14 });

  const em = x => [x, -200, 10, 760];
  const area = (x, y, w, h) => [x, y, w, h];
  const some = (g, atraso = 0) => ({ on: [{ g, a: "some", atraso }] });
  const surge = (g, atraso = 0) => ({ oculto: true, on: [{ g, a: "surge", atraso }] });
  const move = (g, dx, dy, v, atraso = 0) => ({ on: [{ g, a: "move", dx, dy, v, atraso }] });
  const varios = (...acoes) => ({ oculto: acoes.some(a => a.oculto), on: acoes.flatMap(a => a.on) });
  const invisivel = { invisivel: true };
  const pisa = "pisa";

  const F = (titulo, pecas, ini) => ({ titulo, pecas, ini: ini || [30, 296] });

  /* ------------------------------------------------------------------ */
  const MUNDOS = [
    ["Confiança", [
      F("Só andar", [chao(0, 300), chao(300, 80, some(em(262))), chao(380, 260), porta(590)]),
      F("De novo não", [chao(0, 200), chao(200, 60, some(em(165))), chao(260, 160), chao(420, 70, some(em(385))), chao(490, 150), porta(590)]),
      F("Pula mais", [chao(0, 230), chao(285, 45, some(em(222))), chao(330, 310), porta(590)]),
      F("Na cara do gol", [chao(0, 540), chao(540, 66, some(em(505))), chao(606, 34), porta(612)]),
      F("O buraco que segue", [chao(0, 260), chao(260, 80, move(em(228), 100, 0, 3)), chao(440, 200), porta(590)])
    ]],
    ["Espinhos", [
      F("Surpresa", [chao(0, 640), espinho(310, CHAO, 28, surge(em(268))), porta(590)]),
      F("Dois tempos", [chao(0, 640), espinho(220), espinho(372, CHAO, 28, surge(area(205, 0, 20, 270))), porta(590)]),
      F("Ele vem vindo", [chao(0, 640), espinho(520, CHAO, 28, move(em(190), -560, 0, 2.6)), porta(590)]),
      F("Atrás de você", [chao(0, 640), espinho(-40, CHAO, 28, move(em(80), 700, 0, 3.6)), espinho(360), porta(590)]),
      F("Mar de espinhos", [chao(0, 170), chao(470, 170), chao(170, 300), espinho(170, CHAO, 300),
        bloco(205, 262, 55), bloco(305, 240, 55, 14, some(pisa, 14)), bloco(410, 258, 40), porta(590)])
    ]],
    ["Olha o teto", [
      F("Espera", [chao(0, 640), esmaga(270, -40, 40, 40, move(em(210), 0, 320, 10)), porta(590)]),
      F("Um, dois, três", [chao(0, 640), esmaga(170, -40, 40, 40, move(em(110), 0, 320, 10)),
        esmaga(310, -40, 40, 40, move(em(250), 0, 320, 10)), esmaga(450, -40, 40, 40, move(em(390), 0, 320, 10)), porta(590)]),
      F("Agora corre", [chao(0, 640), esmaga(230, -40, 190, 40, move(em(240), 0, 320, 6)), espinho(480, CHAO, 28, surge(em(440))), porta(590)]),
      F("Buraco e bigorna", [chao(0, 290), chao(365, 275), esmaga(345, -40, 40, 40, move(em(245), 0, 420, 7)), porta(590)]),
      F("Chuva de pontas", [chao(0, 640), teto(180, -20, 40, move(em(140), 0, 340, 8)),
        teto(320, -20, 60, move(em(270), 0, 340, 8)), teto(470, -20, 40, move(em(440), 0, 340, 10)), porta(590)])
    ]],
    ["A porta", [
      F("Volta aqui", [chao(0, 640), porta(590, CHAO, some(em(520))), porta(30, CHAO, surge(em(520))),
        espinho(300, CHAO, 28, surge(em(520)))], [120, 296]),
      F("Porta errada", [chao(0, 640), falsa(590), porta(40, CHAO, surge(em(480))), espinho(250, CHAO, 28, surge(em(480)))], [120, 296]),
      F("Subiu", [chao(0, 640), porta(580, CHAO, move(em(520), 0, -110, 7)), bloco(450, 250, 60)]),
      F("Vai e volta", [chao(0, 640), porta(420, CHAO, some(em(380))), porta(590, CHAO, varios(surge(em(380)), some(em(540)))),
        porta(60, CHAO, surge(em(540))), espinho(240, CHAO, 28, surge(em(540))), espinho(480, CHAO, 28, surge(em(540)))]),
      F("Sem chão pra voltar", [chao(0, 250), chao(250, 70, some(em(520))), chao(320, 320),
        porta(590, CHAO, some(em(520))), porta(30, CHAO, surge(em(520)))], [120, 296])
    ]],
    ["Paredes", [
      F("Licença", [chao(0, 640), bloco(520, 262, 24, 58, move(em(190), -600, 0, 2.4)), porta(590)]),
      F("Corre!", [chao(0, 250), chao(320, 150), chao(540, 100), bloco(-70, 0, 40, 360, move(em(60), 760, 0, 2.5)), porta(600)], [60, 296]),
      F("Apertado", [chao(0, 640), bloco(-70, 0, 40, 360, move(em(60), 760, 0, 2.6)), espinho(240), espinho(420), porta(600)], [60, 296]),
      F("Muro na cara", [chao(0, 640), bloco(300, 320, 24, 70, move(em(226), 0, -70, 10)),
        espinho(352, CHAO, 28, surge(em(280))), porta(590)]),
      F("Elevador do mal", [chao(0, 200), bloco(200, 320, 90, 40, move(pisa, 0, -300, 6)), chao(290, 350),
        teto(230, 170, 120), porta(590)])
    ]],
    ["Não vejo nada", [
      F("Cabeçada", [chao(0, 270), chao(340, 300), bloco(300, 196, 30, 14, invisivel), porta(590)]),
      F("Escada fantasma", [chao(0, 640), espinho(190, CHAO, 300), bloco(200, 262, 60, 14, invisivel),
        bloco(320, 240, 60, 14, invisivel), bloco(430, 262, 50, 14, invisivel), porta(590)]),
      F("Qual é o certo?", [chao(0, 150), chao(500, 140), bloco(190, 290, 60), fantasma(270, 290, 60, 14), bloco(350, 290, 60), porta(590)]),
      F("Confia no espinho", [chao(0, 640), isca(200, CHAO, 56), espinho(300, CHAO, 28, surge(em(262))), isca(420, CHAO, 56), porta(590)]),
      F("Chão de mentira", [chao(0, 210), fantasma(210, CHAO, 80), chao(290, 100), fantasma(390, CHAO, 80), chao(470, 170), porta(590)])
    ]],
    ["Ao contrário", [
      F("Ué?", [chao(0, 290), chao(360, 280), inverte(180), porta(590)]),
      F("Vai e desvai", [chao(0, 640), inverte(150), espinho(260), inverte(360), espinho(460), porta(590)]),
      F("No ar", [chao(0, 260), chao(335, 305), inverte(295, { ...surge(area(230, 0, 20, 270)) }), porta(590)]),
      F("Perdido", [chao(0, 640), inverte(200), porta(590, CHAO, move(em(500), -560, 0, 14)), espinho(340, CHAO, 28, surge(em(500)))], [60, 296]),
      F("Nó no cérebro", [chao(0, 200), chao(270, 130), chao(470, 170), inverte(120), inverte(310), espinho(545, CHAO, 24, surge(em(500))), porta(600)])
    ]],
    ["Pula-pula", [
      F("Não pisa", [chao(0, 640), mola(280), teto(220, 120, 180), porta(590)]),
      F("Agora pisa", [chao(0, 250), chao(385, 255), mola(235), espinho(450, CHAO, 28, surge(em(300))), porta(590)]),
      F("Quase lá", [chao(0, 230), chao(370, 270), mola(222), espinho(450, CHAO, 28, surge(area(260, 0, 20, 300))), porta(590)]),
      F("Mola fujona", [chao(0, 230), chao(370, 270), mola(160, CHAO, move(em(130), 62, 0, 4)), espinho(440, CHAO, 28, surge(em(300))), porta(590)]),
      F("Pingue-pongue", [chao(0, 190), chao(285, 60), chao(470, 170), mola(150), mola(300), teto(350, 70, 60), porta(590)])
    ]],
    ["Desmorona", [
      F("Não para", [chao(0, 120), ...[0, 1, 2, 3, 4, 5, 6].map(i => bloco(120 + i * 58, CHAO, 58, 14, some(pisa, 16))), chao(526, 114), porta(590)]),
      F("Pedrinhas", [chao(0, 130), bloco(185, 300, 40, 14, some(pisa, 10)), bloco(285, 280, 40, 14, some(pisa, 10)),
        bloco(385, 300, 40, 14, some(pisa, 10)), chao(485, 155), porta(590)]),
      F("A falsa segurança", [chao(0, 140), bloco(195, 300, 50), bloco(300, 300, 70, 14, some(pisa, 2)), bloco(425, 300, 50), chao(530, 110), porta(592)]),
      F("Escada", [chao(0, 180), bloco(210, 270, 50, 14, some(pisa, 14)), bloco(310, 220, 50, 14, some(pisa, 14)),
        bloco(410, 170, 50, 14, some(pisa, 14)), bloco(520, 150, 120), chao(180, 460), espinho(180, CHAO, 460), porta(590, 150)]),
      F("Tudo cai", [chao(0, 100, some(em(70), 40)), chao(100, 110, some(em(170), 30)), chao(210, 100, some(em(280), 30)),
        chao(370, 100, some(em(440), 30)), chao(470, 170), porta(590)])
    ]],
    ["O Diabo", [
      F("Boas-vindas", [chao(0, 220), chao(220, 60, some(em(186))), chao(280, 360), espinho(390, CHAO, 28, surge(em(345))),
        esmaga(500, -40, 40, 40, move(em(462), 0, 320, 9)), porta(590)]),
      F("Sem respirar", [chao(0, 240), chao(310, 130), chao(505, 135), bloco(-70, 0, 40, 360, move(em(60), 760, 0, 2.5)),
        espinho(360, CHAO, 24), porta(605)], [60, 296]),
      F("Tudo invertido", [chao(0, 220), chao(285, 355), inverte(130), espinho(400, CHAO, 28, surge(em(355))),
        esmaga(505, -40, 40, 40, move(em(468), 0, 320, 9)), porta(592)]),
      F("A porta do diabo", [chao(0, 640), falsa(590), porta(40, 190, surge(em(500))), bloco(150, 250, 60, 14, surge(em(500))),
        bloco(40, 190, 70, 14, surge(em(500))), espinho(300, CHAO, 28, surge(em(500)))], [120, 296]),
      F("Adeus", [chao(0, 180), chao(180, 60, some(em(146))), chao(240, 160), espinho(320, CHAO, 28, surge(em(285))),
        chao(400, 70, some(em(368))), chao(470, 170), porta(520, CHAO, move(em(488), 80, 0, 10)), espinho(560, CHAO, 24, surge(em(488)))])
    ]]
  ];
  const FASES = MUNDOS.flatMap(([mundo, fases], m) => fases.map((f, i) => ({ ...f, mundo, codigo: `${m + 1}-${i + 1}` })));

  /* ------------------------------------------------------------------ */
  const colide = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

  function novo(n){
    const f = FASES[n];
    return {
      p: { x: f.ini[0], y: f.ini[1], w: 18, h: 24, vx: 0, vy: 0, chao: true, folga: 0, lado: 1 },
      inv: false,
      pecas: f.pecas.map(d => ({ d, t: d.t, x: d.x, y: d.y, w: d.w, h: d.h, virado: d.virado,
        oculto: !!d.oculto, visto: !d.invisivel, sumiu: false, usou: false, anda: false, on: (d.on || []).map(() => null) }))
    };
  }
  const ativa = o => !o.sumiu && !o.oculto;
  const solida = o => ativa(o) && (o.t === "chao" || (o.t === "esmaga" && !o.anda));

  // Um quadro do jogo. dir = -1, 0 ou 1; pular = true/false. Devolve "" ou "venceu" ou a causa da morte.
  function passo(e, dir, pular){
    const p = e.p;
    let pisando = null;

    // 1. armadilhas: dispara e anima
    for (const o of e.pecas){
      const on = o.d.on;
      if (!on) continue;
      o.anda = false;
      for (let i = 0; i < on.length; i++){
        const a = on[i];
        let s = o.on[i];
        if (!s){
          const disparou = a.g === "pisa" ? p.pisa === o : colide(p, { x: a.g[0], y: a.g[1], w: a.g[2], h: a.g[3] });
          if (!disparou) continue;
          s = o.on[i] = { espera: a.atraso, dx: 0, dy: 0, fim: false };
        }
        if (s.fim) continue;
        if (s.espera > 0){ s.espera--; continue; }
        if (a.a === "some"){ o.sumiu = true; s.fim = true; }
        else if (a.a === "surge"){ o.oculto = false; s.fim = true; }
        else {
          const resto = Math.hypot(a.dx - s.dx, a.dy - s.dy), k = Math.min(1, a.v / (resto || 1));
          const mx = (a.dx - s.dx) * k, my = (a.dy - s.dy) * k;
          s.dx += mx; s.dy += my; o.x += mx; o.y += my; o.anda = true;
          if (k === 1) s.fim = true;
          if (p.pisa === o){ p.x += mx; p.y += my; }                 // carrega quem está em cima
          else if (o.t === "chao" && ativa(o) && colide(p, o)){      // parede empurra
            if (mx > 0) p.x = o.x + o.w; else if (mx < 0) p.x = o.x - p.w;
          }
        }
      }
    }

    // 2. jogador, eixo X
    const d = e.inv ? -dir : dir;
    p.vx = d * 3; if (d) p.lado = d;
    if (pular && p.folga > 0){ p.vy = -10.5; p.folga = 0; p.chao = false; }
    p.x += p.vx;
    for (const o of e.pecas) if (solida(o) && colide(p, o)){
      if (p.vx > 0) p.x = o.x - p.w; else if (p.vx < 0) p.x = o.x + o.w; else return "esmagado";
      o.visto = true;
    }
    if (p.x < 0) p.x = 0;
    if (p.x > W - p.w) p.x = W - p.w;
    if (e.pecas.some(o => solida(o) && colide(p, o))) return "esmagado";   // preso entre a parede e o canto

    // 3. eixo Y
    p.vy = Math.min(p.vy + .55, 12); p.y += p.vy; p.chao = false;
    for (const o of e.pecas){
      if (!solida(o) || !colide(p, o)) continue;
      if (p.vy >= 0){ p.y = o.y - p.h; p.chao = true; pisando = o; }
      else p.y = o.y + o.h;
      p.vy = 0; o.visto = true;
    }
    p.pisa = pisando;
    p.folga = p.chao ? 5 : Math.max(0, p.folga - 1);     // 5 quadros de tolerância para pular na beirada

    // 4. o que mata, lança ou ganha
    for (const o of e.pecas){
      if (!ativa(o)) continue;
      const dentro = o.t === "espinho" ? colide(p, { x: o.x + 4, y: o.y + 3, w: o.w - 8, h: o.h - 6 }) : colide(p, o);
      if (!dentro) continue;
      if (o.t === "espinho") return "espinho";
      if (o.t === "esmaga" && o.anda) return "bloco";
      if (o.t === "falsa") return "porta";
      if (o.t === "mola" && p.vy >= 0){ p.vy = -14; p.chao = false; p.folga = 0; }
      if (o.t === "inverte" && !o.usou){ o.usou = true; e.inv = !e.inv; }
      if (o.t === "porta") return "venceu";
    }
    if (p.y > H + 30) return "buraco";
    return "";
  }

  return { W, H, CHAO, FASES, MUNDOS, novo, passo, ativa };
})();
