/* =====================================================================
   CONFIGURAÇÕES DO SITE DO MARCOSSVLM
   Este é o ÚNICO arquivo que você precisa mexer para ajustar o site.
   ===================================================================== */
window.CONFIG = {
  nomeDoSite: "Marcossvlm",

  /* --- PERSONAGEM -----------------------------------------------------
     Coloque seus PNGs na pasta "personagem" com os nomes:
     marcossvlm1.png, marcossvlm2.png ... (até marcossvlm10.png)
     Para trocar um, é só substituir o arquivo mantendo o mesmo nome.
     Hoje são 6. Se adicionar mais (até marcossvlm10.png), mude o "total" abaixo.            */
  personagem: { pasta: "personagem/", prefixo: "marcossvlm", extensao: ".png", total: 6 },

  /* --- YOUTUBE --------------------------------------------------------
     Tudo automático: inscritos, vídeos e contador vêm direto do YouTube. */
  youtube: {
    channelId: "UC_LvmUYYdStFT9u73KC4BsQ",
    link: "https://www.youtube.com/@Marcossvlm",
    apiKey: "AIzaSyD0NDB9ivyI7zPUovMf2bFCrU0J0Is0ZT0", // chave da YouTube Data API. Vazia = sem busca automática
    atualizarInscritosACada: 30   // segundos
  },


  /* --- META DE INSCRITOS (barra na página inicial) ----------------------
     Quando bater, aparece a comemoração. Depois é só aumentar o número. */
  metaInscritos: 300,

  /* --- PRÓXIMO VÍDEO (card da página inicial) ---------------------------
     Enquanto "data" estiver vazia, o card mostra o aviso de folga.
     Quando voltar, escreva a data assim: "2027-02-15T18:00:00-03:00" e aparece a contagem. */
  proximoVideo: { data: "", titulo: "Estou de folga 🏖️", texto: "Sem data para o próximo vídeo. Já já eu volto!" },

  musica: { arquivo: "midia/musica.mp3", volume: 0.35 },

  /* --- BOT DO XADREZ ---------------------------------------------------
     Nome, foto (pasta "midia") e frases que ele fala durante a partida.
     As frases são traduções livres de citações de Bobby Fischer.
     Para acrescentar uma frase, escreva uma nova linha entre aspas e vírgula. */
  /* Adversário da velha contra o computador: o personagem (número da pasta "personagem") e as falas amigáveis. */
  velhaBot: {
    nome: "Marcossvlm",
    personagem: 1,
    inicio: ["Bora! Você é o X, eu sou o O. Boa sorte! 😄", "Oi! Vamos ver quem faz a melhor velha!"],
    jogada: ["Boa jogada!", "Hmm, interessante…", "Deixa eu pensar…", "Essa casa foi bem escolhida!", "Ahh, quase!"],
    ganhei: ["Eu ganhei! Mas você joga muito bem, vale a revanche!", "Dessa vez fui eu! Bora de novo?"],
    perdi: ["Parabéns, você ganhou! Muito bem!", "Você foi melhor dessa vez. Revanche?"],
    empate: ["Empatamos! Ninguém perdeu, né?", "Deu velha! Boa partida."]
  },

  bot: {
    nome: "Marcos Ficher",
    foto: "midia/marcos-ficher.webp",
    frases: [
      "Xadrez é guerra sobre o tabuleiro. O objetivo é esmagar a mente do adversário.",
      "Eu me considero um gênio que, por acaso, joga xadrez.",
      "No tabuleiro, só o que importa são os bons lances.",
      "Tudo que eu quero é jogar xadrez. Só isso.",
      "O Gambito do Rei é furado. Perde por força."
    ]
  },

  /* --- RETROSPECTIVA ---------------------------------------------------
     Coloque na pasta "retrospectiva" os arquivos banner2016.png, pfp2016.png,
     banner2017.png, pfp2017.png ... até o último ano (2027 = versão atual).
     Se faltar algum, aparece um aviso no lugar (o site não quebra).

     ======== NOME, @ E INSCRITOS DE CADA ANO: EDITE AQUI ========
     nome: o nome do canal naquele ano.
     arroba: o @ que aparece embaixo do nome.
     inscritos: quantos inscritos naquele ano. Se deixar null, o ano atual
     mostra o número ao vivo do YouTube (anos passados mostram "como era").
     Ex.: 2019: { nome: "Os irmãos", arroba: "@osirmaos", inscritos: 19 },   */
  retrospectiva: {
    pasta: "retrospectiva/", anoInicial: 2016, anoFinal: 2027, extensao: ".png",
    anos: {
      2016: { nome: "Os irmãos", arroba: "@osirmaos", inscritos: 7 },
      2017: { nome: "Os irmãos", arroba: "@osirmaos", inscritos: 10 },
      2018: { nome: "Os irmãos", arroba: "@osirmaos", inscritos: 16 },
      2019: { nome: "Os irmãos", arroba: "@osirmaos", inscritos: 19 },
      2020: { nome: "Os irmãos", arroba: "@osirmaos", inscritos: 25 },
      2021: { nome: "Os Primos", arroba: "@osprimos", inscritos: 38 },
      2022: { nome: "Marcoss0502", arroba: "@marcoss0502", inscritos: 93 },
      2023: { nome: "Marcoss0502", arroba: "@marcoss0502", inscritos: 100 },
      2024: { nome: "Marcoss0502", arroba: "@marcoss0502", inscritos: 140 },
      2025: { nome: "Marcoss0502", arroba: "@marcoss0502", inscritos: 174 },
      2026: { nome: "vlm", arroba: "@Marcossvlm", inscritos: 277 },
      /* 2027 é o ano atual: inscritos null = número ao vivo do YouTube.
         Quando o ano acabar, troque null pelo número e crie o ano seguinte. */
      2027: { nome: "Marcosvlm", arroba: "@Marcossvlm", inscritos: null }
    }
  },

  /* --- BONEQUINHO DO TEMPO SEM POSTAR (página inicial) -----------------
     Quantos dias sem postar -> qual personagem aparece e o que ele fala
     ("falas": escreva quantas quiser, entre aspas e com vírgula). "ate" é o último dia
     da faixa. A última faixa (ate: Infinity) vale para 24 dias em diante. */
  tempoSemPostar: [
    { ate: 5, personagem: 2, falas: [
        "Vídeo fresquinho no canal! Já viu?",
        "Tô on! Essa semana eu tô voando. 🚀",
        "Corre lá assistir, ainda tá quentinho!",
        "Deixa o like que eu posto mais rápido, hein! 👍",
        "Olha só quem postou! Fui eu mesmo. 😎",
        "Comenta lá o que você quer no próximo!"
    ] },
    { ate: 7, personagem: 1, falas: [
        "Faz uns diazinhos, mas tá tudo sob controle.",
        "Já tô pensando no próximo vídeo… 🤔",
        "Calma, uma semana nem conta!",
        "Enquanto isso, que tal jogar alguma coisa aqui no site?",
        "Ideia eu tenho, só falta apertar o REC.",
        "Reassiste o último, vai que você perdeu alguma coisa. 😉"
    ] },
    { ate: 15, personagem: 4, falas: [
        "Hmpf… não me olha assim.",
        "Eu sei que faz tempo, tá bom?",
        "Não é preguiça, é… descanso estratégico.",
        "Pergunta do vídeo de novo pra ver… vou fingir que nem ouvi. 🙄",
        "Tô editando! (Não tô.)",
        "Você também não fez o dever de casa, que eu sei."
    ] },
    { ate: 23, personagem: 3, falas: [
        "EU JÁ FALEI QUE VOU POSTAR! 💢",
        "Para de contar os dias!!",
        "Quem ligou esse cronômetro?! Desliga isso!",
        "Eu tô de FOLGA! Folga também é trabalho! 🏖️",
        "Vai jogar o Counter Attack e me deixa quieto!",
        "Mais um clique em mim e eu adio mais um dia!"
    ] },
    { ate: Infinity, personagem: 5, falas: [
        "Eu abandonei vocês… 😭",
        "Será que ainda lembram de mim?",
        "A câmera tá até com poeira…",
        "Volta, criatividade, eu prometo te tratar bem!",
        "Não se desinscreve, por favor… 🥺",
        "Um dia eu volto. Com o melhor vídeo do mundo. Eu acho."
    ] }
  ],

  /* --- BONEQUINHO ESCONDIDO (canto de baixo) ----------------------------
     Quando alguém clica nele, uma dessas frases aparece num balão.
     Para acrescentar, escreva uma nova linha entre aspas e vírgula. */
  escondido: {
    frases: [
      "Oi!",
      "Tá me tocando?",
      "Cuidado, eu tenho cócegas!",
      "Já se inscreveu no canal?",
      "Me deixa em paz, tô gravando!",
      "Você de novo?!",
      "Shhh... eu tô escondido.",
      "Bora assistir um vídeo?",
      "Não tenho nada pra você hoje 😅",
      "Psiu! Clica no sininho 🔔"
    ]
  },

  /* Menu de cima: [texto, página, páginas que ficam destacadas junto].
     "Jogos" é a página que lista os jogos; o xadrez fica dentro dela. */
  /* Quadro "Novidades" do Início: coloque a mais nova em cima. Só as 3 primeiras aparecem; as outras somem sozinhas. */
  novidades: [
    "Página de fan-artes no ar, e as conquistas agora fazem um plim.",
    "Medalhas de bronze, prata e ouro, com filtro na página de Conquistas.",
    "Dia 20/09 tem festa de aniversário do canal, com medalha especial.",
    "FNABH (o antigo FNAF) agora tem 5 noites, cada uma mais difícil.",
    "Medalhas novas, inclusive do Counter Attack, e a platina.",
    "Desafio do dia no Troll.",
    "Dá para levar o progresso para outro aparelho pela página de Conquistas."
  ],

  /* Fan-artes: coloque a imagem em midia/fanarts/ e acrescente uma linha aqui */
  fanarts: [
    { arquivo: "midia/fanarts/bia-2022-10-23.webp", autor: "Bia", data: "23/10/2022" }
  ],

  menu: [
    ["Início", "index.html"],
    ["Vídeos", "videos.html"],
    ["Retrospectiva", "retrospectiva.html"],
    ["Tempo sem postar", "sem-postar.html"],
    ["Jogos", "jogos.html", ["xadrez.html", "troll.html", "fnaf.html", "velha.html", "futi.html", "counter-attack.html", "conquistas.html", "estatisticas.html"]]
  ]
};
