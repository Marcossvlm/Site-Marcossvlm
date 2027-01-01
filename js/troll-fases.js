/* =====================================================================
   TROLL: a física, as armadilhas e as 100 fases (20 mundos de 5).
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

  // parede que sai da esquerda e vem atrás de você
  const parede = v => bloco(-70, 0, 40, 360, move(em(60), 760, 0, v));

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
,
    /* ---------- a partir da fase 51 fica muito mais difícil ---------- */
    ["Ele aprendeu", [
      F("Lembra do chão?", [teto(190, 200, 26, surge(em(146))), chao(0, 150), chao(150, 60, some(em(116))), chao(210, 80), chao(290, 60, some(em(256))), chao(350, 80),
        chao(430, 60, some(em(396))), chao(490, 150), espinho(528, CHAO, 24, surge(em(482))), porta(600)]),
      F("O buraco anda", [chao(0, 200), chao(200, 70, move(em(168), 90, 0, 3)), chao(360, 100), chao(460, 70, move(em(420), -95, 0, 3)),
        chao(530, 110), espinho(556, CHAO, 24, surge(em(505))), porta(612)]),
      F("Um atrás do outro", [chao(0, 640), espinho(190, CHAO, 28, surge(em(158))), espinho(278, CHAO, 28, surge(em(246))),
        espinho(366, CHAO, 28, surge(em(334))), espinho(454, CHAO, 28, surge(em(422))), porta(590)]),
      F("Dois trens", [teto(190, 200, 26, surge(em(146))), chao(0, 640), espinho(520, CHAO, 28, move(em(100), -620, 0, 3)), espinho(600, CHAO, 28, move(em(100), -700, 0, 5, 30)),
        espinho(300, CHAO, 28, surge(em(252))), porta(590)]),
      F("Corredor da vergonha", [chao(0, 190), chao(190, 70, some(em(156))), chao(260, 380), teto(330, -20, 50, move(em(296), 0, 340, 9)),
        espinho(420, CHAO, 28, surge(em(385))), esmaga(510, -40, 40, 40, move(em(470), 0, 320, 10)), porta(590)])
    ]],
    ["Jardim de espinhos", [
      F("Canteiros", [chao(0, 640), espinho(130, CHAO, 60), espinho(270, CHAO, 60), espinho(410, CHAO, 60),
        espinho(222, CHAO, 20, surge(em(190))), porta(590)]),
      F("De todo lado", [chao(0, 640), espinho(-40, CHAO, 28, move(em(90), 700, 0, 2.2)), espinho(640, CHAO, 28, move(em(90), -700, 0, 2.5)),
        espinho(320, CHAO, 28, surge(em(284))), porta(590)]),
      F("Três degraus", [chao(0, 640), espinho(150, CHAO, 340), bloco(185, 268, 45), bloco(290, 268, 45, 14, some(pisa, 12)),
        bloco(395, 268, 50), espinho(425, 268, 20, surge(em(372))), porta(590)]),
      F("Agora é de verdade", [teto(190, 200, 26, surge(em(146))), chao(0, 640), isca(160, CHAO, 56), espinho(290, CHAO, 56), isca(420, CHAO, 56),
        espinho(420, CHAO, 56, surge(em(385))), porta(590)]),
      F("Piscina de pontas", [chao(0, 640), espinho(120, CHAO, 420), bloco(150, 270, 50), bloco(250, 240, 40, 14, some(pisa, 8)),
        bloco(345, 270, 40, 14, some(pisa, 8)), bloco(450, 245, 40, 14, move(pisa, 60, 0, 2, 10)), porta(590)])
    ]],
    ["Terremoto", [
      F("Quatro bigornas", [espinho(130, CHAO, 26, surge(em(86))), chao(0, 640), ...[[145, 112], [250, 217], [355, 322], [460, 427]].map(([x, g]) => esmaga(x, -40, 40, 40, move(em(g), 0, 320, 10))), porta(590)]),
      F("O céu caiu", [chao(0, 640), esmaga(100, -40, 430, 40, move(em(60), 0, 320, 1.7)), espinho(240), porta(590)]),
      F("Pontas do teto", [chao(0, 170), chao(240, 110), chao(420, 220), teto(270, -20, 50, move(em(200), 0, 340, 5)),
        teto(470, -20, 60, move(em(400), 0, 340, 10)), porta(590)]),
      F("Sem sossego", [chao(0, 200), chao(270, 370), esmaga(250, -40, 40, 40, move(em(160), 0, 420, 8)),
        esmaga(330, -40, 40, 40, move(em(288), 0, 320, 10)), espinho(440, CHAO, 28, surge(em(405))),
        esmaga(520, -40, 40, 40, move(em(482), 0, 320, 10)), porta(590)]),
      F("Desabou tudo", [chao(0, 130), chao(130, 120, some(em(170), 16)), chao(250, 80), chao(330, 120, some(em(370), 16)), chao(450, 190),
        esmaga(270, -40, 40, 40, move(em(232), 0, 320, 8)), esmaga(500, -40, 40, 40, move(em(462), 0, 320, 10)), porta(590)])
    ]],
    ["Porteiro maluco", [
      F("Três mudanças", [chao(0, 640), porta(320, CHAO, some(em(280))), porta(590, CHAO, varios(surge(em(280)), some(em(540)))),
        porta(40, CHAO, surge(em(540))), espinho(200, CHAO, 28, surge(em(540))), espinho(390, CHAO, 28, surge(em(540)))], [110, 296]),
      F("Só mentira", [chao(0, 640), falsa(300), falsa(590), porta(40, CHAO, surge(em(560))), espinho(180, CHAO, 28, surge(em(560))),
        espinho(440, CHAO, 28, surge(em(560)))], [120, 296]),
      F("Cobertura", [chao(0, 640), porta(590, CHAO, some(em(520))), porta(40, 150, surge(em(520))), espinho(110, CHAO, 340, surge(em(520))),
        bloco(460, 262, 60, 14, surge(em(520))), bloco(330, 215, 60, 14, surge(em(520))), bloco(190, 180, 60, 14, surge(em(520))), bloco(30, 150, 80, 14, surge(em(520)))], [120, 296]),
      F("Porta no abismo", [chao(0, 260), chao(340, 300), porta(590, CHAO, some(em(500))), porta(290, CHAO, surge(em(500))),
        espinho(420, CHAO, 28, surge(em(500))), espinho(180, CHAO, 28, surge(em(500)))]),
      F("Vai e volta e vai", [chao(0, 640), porta(590, CHAO, some(em(540))), porta(30, CHAO, varios(surge(em(540)), some(em(80)))),
        porta(600, CHAO, surge(em(80))), espinho(200, CHAO, 28, surge(em(540))), espinho(380, CHAO, 28, surge(em(540))),
        espinho(290, CHAO, 28, surge(em(80))), espinho(470, CHAO, 28, surge(em(80)))], [150, 296])
    ]],
    ["Trituradora", [
      F("Sem parar", [chao(0, 640), parede(2.7), espinho(180), espinho(300), espinho(420), espinho(528, CHAO, 24, surge(em(488))), porta(600)], [60, 296]),
      F("Buracos e pressa", [chao(0, 170), chao(240, 90), chao(400, 80), chao(550, 90), parede(2.6), porta(605)], [60, 296]),
      F("Chuva na fuga", [chao(0, 640), parede(2.3), esmaga(220, -40, 40, 40, move(em(170), 0, 320, 10)),
        esmaga(390, -40, 40, 40, move(em(340), 0, 320, 10)), espinho(510), porta(600)], [60, 296]),
      F("Mola de emergência", [chao(0, 230), chao(380, 260), parede(2.4), mola(190), espinho(470, CHAO, 28, surge(em(360))), porta(600)], [60, 296]),
      F("Ponte em fuga", [chao(0, 140), ...[165, 230, 295, 360, 425].map(x => bloco(x, CHAO, 36, 14, some(pisa, 8))), chao(488, 152),
        parede(2.4), porta(610)], [60, 296])
    ]],
    ["Cego de verdade", [
      F("Escada no escuro", [chao(0, 640), espinho(130, CHAO, 300), bloco(170, 285, 40, 14, invisivel), bloco(260, 255, 40, 14, invisivel),
        bloco(350, 285, 40, 14, invisivel), porta(590)]),
      F("Galo na testa", [chao(0, 640), bloco(176, 222, 22, 14, invisivel), espinho(200), bloco(376, 222, 22, 14, invisivel), espinho(400), porta(590)]),
      F("Queijo suíço", [chao(0, 120), fantasma(120, CHAO, 70), chao(190, 50), fantasma(240, CHAO, 60), chao(300, 50), fantasma(350, CHAO, 80),
        chao(430, 40), fantasma(470, CHAO, 60), chao(530, 110), porta(600)]),
      F("Troca de lugar", [teto(190, 200, 26, surge(em(146))), chao(0, 640), espinho(200, CHAO, 28, some(em(160))), espinho(285, CHAO, 28, surge(em(160))),
        espinho(430, CHAO, 28, some(em(380))), espinho(512, CHAO, 24, surge(em(380))), porta(590)]),
      F("Fé cega", [teto(160, 200, 26, surge(em(116))), chao(0, 640), espinho(110, CHAO, 420), bloco(140, 285, 36, 14, invisivel), bloco(215, 255, 36), fantasma(290, 255, 40, 14),
        bloco(355, 255, 36, 14, invisivel), bloco(445, 285, 36, 14, invisivel), porta(590)])
    ]],
    ["Espelho", [
      F("Gira e gira", [chao(0, 170), chao(235, 90), chao(390, 90), chao(550, 90), inverte(100), inverte(268), inverte(425), porta(605)]),
      F("Troca-troca", [chao(0, 640), inverte(120), espinho(200), inverte(272), espinho(340), inverte(412), espinho(480), porta(590)]),
      F("Confuso e amassado", [chao(0, 640), inverte(140), esmaga(230, -40, 40, 40, move(em(188), 0, 320, 10)), inverte(320),
        esmaga(420, -40, 40, 40, move(em(378), 0, 320, 10)), espinho(520), porta(590)]),
      F("Fuga invertida", [chao(0, 640), parede(2.3), inverte(200), espinho(300), inverte(400), espinho(470), porta(600)], [60, 296]),
      F("Do avesso", [chao(0, 640), inverte(300), porta(590, CHAO, some(em(500))), porta(30, CHAO, surge(em(500))),
        espinho(160, CHAO, 28, surge(em(500))), espinho(420, CHAO, 28, surge(em(500))), inverte(230, surge(em(500)))], [60, 296])
    ]],
    ["Pula-pula do mal", [
      F("Baixa a cabeça", [chao(0, 150), chao(300, 340), mola(120), teto(250, 106, 60), espinho(500), porta(590)]),
      F("Ilhas de mola", [chao(0, 150), mola(112), chao(262, 44), mola(270), chao(450, 190), espinho(470, CHAO, 28, surge(em(380))), porta(590)]),
      F("Proibido pular errado", [chao(0, 640), teto(140, 124, 400), mola(170), espinho(245), mola(320), espinho(395), mola(470), porta(590)]),
      F("Lá no alto", [chao(0, 640), espinho(200), mola(390, CHAO, move(em(340), 44, 0, 4)), bloco(530, 160, 110), espinho(478, CHAO, 162), porta(600, 160)]),
      F("Três saltos", [chao(0, 130), mola(96), chao(255, 44), mola(262), chao(420, 40), mola(425), chao(560, 80), teto(330, 50, 40), porta(608)])
    ]],
    ["Ruínas", [
      F("Pedrinhas podres", [chao(0, 90), ...[130, 205, 280, 355, 430, 490].map(x => bloco(x, 300, 30, 14, some(pisa, 6))), chao(555, 85), porta(605)]),
      F("Montanha", [teto(130, 200, 26, surge(em(86))), chao(0, 640), espinho(100, CHAO, 430), bloco(130, 272, 40, 14, some(pisa, 6)), bloco(212, 226, 40, 14, some(pisa, 6)),
        bloco(294, 190, 40, 14, some(pisa, 6)), bloco(376, 226, 40, 14, some(pisa, 6)), bloco(458, 272, 40, 14, some(pisa, 6)), porta(590)]),
      F("Fim do mundo", [chao(0, 100, some(em(60), 30)), chao(100, 90, some(em(130), 20)), chao(230, 90, some(em(260), 20)),
        chao(360, 90, some(em(390), 20)), chao(490, 150), esmaga(520, -40, 40, 40, move(em(482), 0, 320, 10)), porta(598)]),
      F("Carona", [chao(0, 120), bloco(150, 300, 50, 14, move(pisa, 90, 0, 2)), bloco(340, 300, 50, 14, move(pisa, 90, 0, 2)),
        chao(520, 120), teto(300, 130, 30), porta(600)]),
      F("Ruína em chamas", [chao(0, 120), ...[[150, 300], [232, 272], [314, 300], [396, 272], [474, 300]].map(([x, y]) => bloco(x, y, 40, 14, some(pisa, 5))),
        chao(545, 95), parede(2.0), porta(610)], [60, 296])
    ]],
    ["O Diabo Supremo", [
      F("Revisão", [chao(0, 160), chao(160, 60, some(em(126))), chao(220, 420), espinho(300, CHAO, 28, surge(em(266))),
        esmaga(390, -40, 40, 40, move(em(352), 0, 320, 10)), espinho(500, CHAO, 28, surge(em(464))), porta(590)]),
      F("Fuga do avesso", [chao(0, 170), chao(240, 110), chao(415, 225), parede(2.4), inverte(205), inverte(360), espinho(490, CHAO, 28, surge(em(450))), porta(600)], [60, 296]),
      F("Labirinto de portas", [chao(0, 640), falsa(250), porta(590, CHAO, some(em(520))), porta(40, 180, surge(em(520))),
        bloco(455, 262, 55, 14, surge(em(520))), bloco(320, 225, 55, 14, some(pisa, 10)), bloco(180, 210, 55, 14, surge(em(520))),
        bloco(30, 180, 80, 14, surge(em(520))), espinho(120, CHAO, 320, surge(em(520)))], [120, 296]),
      F("Nada é real", [teto(130, 200, 26, surge(em(86))), chao(0, 110), chao(110, 420), espinho(110, CHAO, 420), bloco(140, 282, 40, 14, invisivel), bloco(225, 252, 40, 14, some(pisa, 8)),
        fantasma(300, 252, 36, 14), bloco(355, 252, 40, 14, invisivel), bloco(445, 282, 40, 14, some(pisa, 8)), chao(530, 110),
        esmaga(560, -40, 30, 40, move(em(526), 0, 320, 10)), porta(605)]),
      F("O último", [chao(0, 150), chao(150, 60, some(em(116))), chao(210, 140), esmaga(262, -40, 40, 40, move(em(222), 0, 320, 10)),
        chao(420, 60), chao(550, 90), porta(590, CHAO, some(em(550))), porta(30, CHAO, surge(em(550))),
        espinho(100, CHAO, 24, surge(em(550))), espinho(318, CHAO, 24, surge(em(550))), espinho(440, CHAO, 20, surge(em(550)))])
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
