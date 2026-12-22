# Marcossvlm site — Tool description

What each page, button and function does, what the viewer sees, and what it does not do.
Written for the person presenting the site.

## Shared layout (every page)

- **Background:** `midia/fundo.jpg` behind every page (a dark blue overlay sits on top of it).

- **Top bar (blue):** logo (character 2) and the site name "Marcossvlm". Menu: Início, Vídeos, Retrospectiva, Tempo sem postar, Jogos. On screens up to 860 px wide, the menu collapses behind a ☰ button. The bar hides when the page scrolls down and comes back when it scrolls up.
- **Bottom-right peeker:** character 6 peeks from the corner, tooltip "Oi! 👋". Hovering slides it up. Clicking does nothing.
- **Music button (bottom-left, 🔇 / 🔊):** plays `midia/musica.mp3` at 35% volume. Music only starts after the first click on the page (browser rule). The choice is remembered in the browser: off stays off. Pressing it again toggles the music. The playback position is kept while moving between pages in the same tab.
- **Footer:** "Site do Marcossvlm".
- **Scroll animation:** blocks fade and slide in as they appear. Turned off for people who ask the system for reduced motion.
- **Error screen (any page that fails):** character 5 and the text "Ops! Algo deu errado 😵‍💫" with the button **Tentar de novo** (reloads the page). Each page shows its own sentence under the title, listed below.
- **Missing character image:** if a character file is missing, a simple placeholder figure is shown instead. The page does not break.

## Início (index.html)

- **Title "Opa Salve Ae"** and subtitle "Bem-vindo ao site do Marcossvlm". Static text.
- **▶ Ver o canal:** opens the YouTube channel in a new tab (link from config).
- **Character 1** is the big image beside the title.
- **Card "Inscritos agora (ao vivo)":** the current subscriber count from YouTube. It refreshes every 30 seconds (config) and animates when the number changes. If YouTube does not answer, it shows "—".
- **Card "Tempo sem postar vídeo":** counts days, hours and minutes since the newest upload, updating every second. The character beside it changes with the days (config "tempoSemPostar"): 0–5 days = character 2, 6–7 = character 1, 8–15 = character 4, 16–23 = character 3, 24 or more = character 5. If YouTube does not answer, it shows "–".
- **Card "Último vídeo":** title of the newest video. Clicking opens it on YouTube. If it fails: "Não consegui carregar 😵".
- **"Explore o site" cards:** Vídeos, Retrospectiva, Jogos.
- **Hidden character in the bottom-right corner:** peeks up on hover. Clicking it shows a speech bubble with a random phrase ("Oi!", "Já se inscreveu no canal?", ...). The phrases are in config "escondido". The bubble disappears by itself after about 2.6 seconds.
- **Does not:** show a count of days when the newest upload was private or deleted (those are skipped by the channel list).

## Vídeos (videos.html)

- **Title "Todos os vídeos"** and a counter "N vídeos" (with " em AAAA" when a year is picked).
- **Search box "🔎 Buscar vídeo...":** filters by title as you type, ignoring upper and lower case.
- **Year menu "Todos os anos":** lists only the years that have at least one video, newest first. Picking a year shows only that year's videos. The search and the year filter work together.
- **Video cards:** thumbnail, title, and date (pt-BR). Clicking opens the video on YouTube in a new tab.
- **Message on failure:** "Não consegui falar com o YouTube."
- **Limit:** none. It reads every video on the channel, page by page, until the end. Private and deleted videos are not listed. The list is kept in the browser for 10 minutes to save YouTube quota. The Retrospectiva page reads the same list.
- **Does not:** play videos on the site itself.

## Retrospectiva (retrospectiva.html)

- **Slider 2016 → 2026:** moves the year. Arrow keys left and right also change the year. Clicking a year label under the slider jumps to it.
- **Banner and profile photo:** show the image for the chosen year (`retrospectiva/banner<ano>.png`, `pfp<ano>.png`). If an image is missing, a notice shows the file name to add, and the rest of the page keeps working.
- **Channel name, @ and subscribers for each year:** all come from config (`retrospectiva.anos`). Each year has its own name, its own @ and its own number. Changing them there changes this page.
  - Years 2016 to 2025 show their configured number as "N inscritos em AAAA".
  - 2026 (current year) shows the live YouTube count, as "N inscritos", while its config value is empty (null). Putting a number there shows that number instead.
  - A past year with no number shows "como era em AAAA". No number is invented.
- **Button "Inscrever-se":** opens the channel.
- **Tabs (Início, Vídeos, Lives, Playlists):** visual only. Only "Início" works; the others do nothing yet.
- **List "Vídeos de AAAA":** the videos of the year picked on the slider only (the same list as the Vídeos page). The counter says "N vídeos em AAAA". There is no year menu on this page any more: the slider is the filter.
- **Message on failure:** "Não consegui falar com o YouTube." in the list.
- **Does not:** find historical subscriber counts by itself. The YouTube service only gives today's number, so past numbers are typed in the config.

## Tempo sem postar (sem-postar.html, in the menu)

- **Menu item "Tempo sem postar":** opens this page, next to Retrospectiva.
- **Subtitle:** "Desde o primeiro vídeo • último vídeo há N dias" (days since the newest upload).
- **Period menu:** "Desde 2016 (tudo)" shows the whole history. Picking a year (for example 2016) shows only the pauses inside that year, from 1 January to 31 December (or to today, for the current year).
- **Chart:** each bar is the pause between one video and the one before it, placed on the date of the later video. The tallest bar is yellow. When the period reaches today, the orange bar at the right is the number of days since the newest upload. Hovering a bar shows its number of days and the video title. The labels along the bottom are years (whole history) or months (one year).
- **Numbers above the chart:** days since the last video (or the number of videos, for a past year), the longest pause with its date, and the average pause.
- **Character:** the image beside the title is character 3, always.
- **Message on failure:** "Não consegui falar com o YouTube."
- **Does not:** change the time of the bars to the hour, or show a pause before the first video of the channel. The chart uses the same video list as Vídeos (10-minute cache).

## Jogos (jogos.html)

- **Title "Jogos"** with character 1 beside it, and three cards: **♟️ Xadrez**, **😈 Troll** (110 phases) and **🐻 FNAF** (the night-shift game).
- **Menu item "Jogos":** stays highlighted when Xadrez is open.
- **Does not:** list the test games (see below).

## Xadrez (xadrez.html and js/xadrez.js)

- **Opponent:** Marcos Ficher, with his photo (`midia/marcos-ficher.webp`), taken from the config. The name and photo are not typed in the page.
- **🤖 Jogar contra Marcos Ficher:** starts a match against the computer. Pick the level first: Fácil, Médio or Difícil. Easy sometimes makes a random move on purpose. Pick the colour too: "Jogar de brancas" (you start, default) or "Jogar de pretas" (Marcos Ficher, white, makes the first move and the board turns so your pieces are at the bottom).
- **Speech box (under the status line):** Marcos Ficher says one phrase from the config (the speech box is shared with the tic-tac-toe, see `criarFala` in `js/comum.js`). The phrase changes on every move, yours and his, and one is shown at the start of each match. It is hidden in online matches: Marcos Ficher says nothing there. It never repeats the phrase just before. The phrases are free translations of quotes attributed to Bobby Fischer. Some quotes come from community lists and have not been checked against original sources.
- **Status line:** "Sua vez", "Marcos Ficher pensando… 🤔", "XEQUE!" when your king is attacked, and the result at the end ("Xeque-mate!" or "Empate por afogamento").
- **Board:** click a piece to see its legal moves, then click the square. Promotion is always to queen (automatic, no choice).
- **Rules implemented:** check, checkmate, castling, en passant, promotion, stalemate.
- **⬅ Voltar:** reloads the page (back to the start).
- **🔄 Reiniciar (solo):** starts a new match against Marcos Ficher, with the colour chosen in the menu. In online mode, it says to create a new room instead.
- **🌐 Criar / entrar (online):** a room code (up to 20 letters, numbers or symbols except `. # $ [ ] /`) shared with a friend. The person who creates the room plays white; the friend who types the same code plays black. No server and no account: the two browsers connect directly (PeerJS/WebRTC, using the free public PeerJS service only to introduce them). Both must have the page open at the same time. A third person who types the code is refused. Nothing is saved: if the white player closes the page, the room ends.
- **💬 Chat (online only):** appears under the board when an online match starts. Type a nick (up to 20 characters, remembered in this browser) and any text, then **Enviar** or Enter. Your messages show in blue on your side, the friend's in white. The chat has no word filter and no length limit. Messages go straight to the friend and are not saved; they disappear when the page is closed or reloaded. If the friend leaves, the chat shows "Adversário saiu da sala." If the connection is down, it shows "Sem conexão com o adversário: a mensagem não foi enviada." and the nick is required before sending ("Seu nick" box).
- **Does not:** keep a solo match after reloading. It does not show the move list or let you undo a move. It has no spectators. Online, if one side leaves, the status says "adversário saiu" and the moves stop.
- **Messages on failure (online):** "Não existe sala com esse código. Peça para seu amigo criar a sala primeiro." (the friend typed a code nobody created) and "Não consegui conectar ao jogo online. Confira a internet e tente de novo." The waiting line for the white player: "esperando o adversário entrar…".

## Pages not linked from the menu (test pages)

These open only by typing the address. They do not appear in the menu or in the Jogos page.

### teste-penaltis.html — Pênaltis ⚽ (FIFA-style shootout)
- **Goal:** 5 kicks each, then sudden death if tied. A side that cannot catch up ends the shootout early.
- **Your kick:** click a square of the goal (3 × 3 grid). The keeper dives to a random square. The keeper saves when he dives to the same square, or to the same column about 30% of the time.
- **CPU kick:** the CPU chooses a square in secret. You click where the keeper dives.
- **Messages:** "GOOOL! ⚽", "DEFENDEU! 🧤", "Pra fora! 😬" (about 12% of the misses that were not saved go wide). The score line reads "Você X x Y CPU".
- **🔄 Novo jogo:** resets the shootout.
- **Does not:** have a full football match, players, team choice or sound. It is a penalty game only.

### troll.html — Troll 😈 (listed in Jogos, 110 phases)
- **Controls:** ← → or A D to move, Space, ↑ or W to jump. On a phone or tablet (touch screen), three buttons appear under the game: ◀ ESQUERDA, PULAR and DIREITA ▶. Holding a button moves or jumps; letting go stops. The buttons show only on touch screens; on a computer they stay hidden.
- **Phases:** 110. The first 10 are written by hand (titles below). Phases 11 to 110 are titled "Desafio 1" to "Desafio 100", generated from a fixed seed, so each one is always the same. They get harder: more pits, spikes and ceiling blocks. Pits are at most 80 px wide, so every pit can be jumped. The first 10, in this order. Each one shows its title when it starts: "Fase 1: O buraco", "A bandeira foge", "Chão de mentira", "Teto cheio de blocos", "O chão invisível", "Espinhos em fila", "Sumiço e teto", "Corre pra trás", "Plataformas e falsos", "Final: ou não?".
- **Flag that runs:** in phases 2 and 8 the flag jumps to the other side the first time you come close to it.
- **Ceiling blocks:** fall when you pass a set x position; touching one kills you.
- **Death messages:** "Cuidado com o buraco 🕳️", "Chão de mentira 🤥", "Espinho? Sério? 🌵", "Quem coloca bloco no teto?! 🙃". Each death adds one to "Mortes". The level restarts.
- **Win messages:** "Fase N zerada... mas a próxima é pior 😈" between phases, and after phase 10 "Você zerou... ou não? 😈 Clique em Recomeçar.".
- **Messages:** "Chão invisível! 👻" (first touch of the hidden platform), "A bandeira fugiu! 🏃".
- **🔄 Recomeçar do zero:** back to Level 1 and the death count to 0. Message "Recomeçando... de novo? 🙃".
- **Sprites:** the pictures are files in the `sprite/` folder (jogador, bandeira, espinho, armadilha, chao, chao-falso, chao-oculto, all `.png`, transparent background). Replace a file keeping its name. If a file is missing, a coloured square is drawn instead.
- **Does not:** save progress, have sound, or a score table. Phases are data at the top of `troll.html`.

### velha.html — Jogo da velha ❌⭕ (card in Jogos, also highlighted with Jogos in the top menu)
- **Choice of mark (menu, next to the button):** "Jogar de X" (default: you are X and start) or "Jogar de bola (O)" (you are O; Marcossvlm is X and plays first, about 0.6 seconds after the page of the match opens). Marcossvlm always takes the other mark.
- **🤖 Jogar contra o Marcossvlm:** you play your chosen mark (X by default). Marcossvlm (character 1, from the `personagem` folder) plays the other mark about 0.6 seconds after each of your moves. He wins if he can, blocks you if he must, otherwise takes the centre, then a corner, then any free square. He is not hard to beat. His speech box shows a friendly line at the start, after each move, and at the end: when he wins ("Eu ganhei! Mas você joga muito bem, vale a revanche!"), when you win ("Parabéns, você ganhou! Muito bem!"), and on a draw. Phrases are in `velhaBot` in `js/config.js`. Status line: "Sua vez (X)", "Marcossvlm está pensando… 🤔", "Você venceu! 🎉" or "Marcossvlm venceu! 😄". **🔄 Nova partida** starts over against him. No chat in this mode.
- **Messages:** the phrases are the only text he shows. No server, no account.
- **Online chat:** the same chat as chess, under the board, only in online matches. The nick and text rules are the same.
- **Room code:** type a code, then **🌐 Criar / entrar**. (Online matches only.) The person who creates the room plays X; the friend who types the same code plays O. A third person is refused. No server, no account.
- **Playing:** click an empty square on your turn. Each move is sent straight to the other browser.
- **Result:** the line "X venceu! 🎉", "O venceu! 🎉" or "Empate 🤝".
- **🔄 Nova partida:** clears the board for both players. Keeps X and O.
- **Messages on failure:** the same two as chess ("Não existe sala com esse código…" and "Não consegui conectar ao jogo online…").
- **👥 Jogar no mesmo aparelho:** plays X and O on the same device, with no connection needed. Always works. Turn and result show in the status line.
- **🔄 Nova partida (online):** clears the board for both players. Either player can press it.
- **Does not:** keep a local game after reloading, or have spectators. The chat only exists in online matches.

## FNAF (fnaf.html, listed in Jogos)

A night-shift game, "Five Nights at Bisa's house", built from the zip the user sent (its media is in the `fnaf/` folder). The text on the screen is in Portuguese; this description is in English like the rest of this file.

- **Start screen:** "COMEÇAR A NOITE" starts a night. The text says: sobreviva até as 6 AM (survive until 6 AM).
- **Start screen (before COMEÇAR A NOITE):** the title, then a "Como jogar" list in Portuguese: the office at night (12 AM to 6 AM, 45 seconds per hour); the office light (hold Control or LANTERNA to turn it off, release to turn it back on, and it recharges the battery in the dark); the window and door views (dark by default, hold to light); the battery (light, monitor and cameras use it, and at zero the office goes dark; broken ventilation doubles the use); the notebook and the map; the left panel (click a broken system 4 times to fix it); the music box (wind it, or the bolinha catches you after 4 seconds empty). Then "Os bichos": RED comes to the window, 4 quick taps on Control (or LANTERNA) while looking at the window; YELLOW and ORANGE come to the door, 4 quick taps while looking at the door; BLUE comes to the door, hold the light on for 2.5 seconds while looking at the door. A creature left 7 seconds at the window or door without being sent away gives you the jumpscare. The list is shown only before the first night; after a night ends, the end screens use their own text.
- **Clock (top right):** 12 AM to 6 AM. Each hour lasts 45 seconds, so a night is 270 seconds.
- **Battery (top right, under the clock):** starts at 100%. It is green, and turns red below 20%.
  Rates (per second, from 100%): office light drains 0.2 (about 8 minutes to empty); window or right view with the light on drains 0.6 (about 3 minutes); the camera monitor drains 0.2 (about 8 minutes); a constant base use of 0.05 runs all the time, in every view (about 33 minutes alone); in the dark office it recharges 0.9 (about 2 minutes to full). A broken ventilation doubles the drain. Changed to make the battery run out faster and recharge faster, for more difficulty.
- **Office:** the light is on by default. The battery drains while the light is on. **Holding Control** turns the light off and the battery recharges while it is dark.
- **Notebook (middle of the desk):** opens the cameras. Not possible while holding Control.
- **Look up (top of the screen):** opens the window view. Not possible while holding Control.
- **Look right (right edge):** opens the door view.
- **Trigger areas:** the notebook, look-up, look-right and left-edge areas are shown as white boxes at 25% opacity, so you can see where to click.
- **Left-edge panel (PAINEL DE MANUTENÇÃO):** opens from the left edge of the office (not possible while holding Control). It shows two systems: VENTILAÇÃO and CÂMERAS. From time to time one of them breaks, with a message on the screen ("A ventilação parou! A bateria gasta mais rápido." or "As câmeras caíram! Conserte no painel da esquerda."). Clicking the broken system 4 times repairs it (the counter shows "conserte: n/4"). While ventilation is broken, the battery drains twice as fast. While the cameras are broken, the static is strong and the creatures do not show on the camera monitor (they still attack the window and the door). Only one system breaks at a time, and a new breakdown comes about 40 to 70 seconds later.
- **Window and door views:** the screen is dark by default. **Holding Control** turns the light on (it uses battery). Going back to the office: VOLTAR.
- **The window attack (red creature):** a warning appears: "⚠ Tem alguém na janela!". Tap Control quickly 4 times, while you are in the window view, to send it away. If 7 seconds pass and you have not sent it away, you get the jumpscare. This happens whether the cameras are open or closed.
- **The door attacks (yellow and orange creatures):** the same as the window, with 4 quick taps and a 7-second timer.
- **The door attack (blue creature):** hold Control with the light on for 2.5 seconds within the 7 seconds. The progress is shown. Letting go resets the progress. Timer: 7 seconds, the same as the others. If it runs out, you get the jumpscare.
- **Creatures' movement:** they walk along the paths of the sketch (LADO DE FORA, QUINTAL, FUNDOS, PALCO) and then to the attack points (JANELA, PORTA). Only one creature can be at the door at a time; the others wait. Each move takes about 9 to 16 seconds, and they speed up a little (about a quarter faster) as the night goes on. A creature sent away goes back a room.
- **Cameras (CAM 1 to CAM 4):** the four green rooms of the sketch. There are no CAM 1 to CAM 4 buttons. The map is in the bottom-right corner, 460 px square (smaller on narrow screens, up to 92% of the screen width), and is the only way to switch cameras: click a green room on the map. A creature shows up in the camera of the room it is in. The minimap is drawn in the page (SVG) from the sketch: green rooms are the cameras, red dots are the window (JANELA) and the door (DIREITA), the cyan dot is you, and the black lines are the paths. Clicking a green room on the map opens that camera. The creatures show as coloured dots, moving with them.
- **Music box (bottom left of the cameras):** it runs down all the time, whether the cameras are open or closed (about 67 seconds from full, faster than before to make the night harder). Click it to wind it up (+9 each click). If it stays empty for 4 seconds, the bolinha (the puppet) gets you. Winding works only while the cameras are open.
- **Jumpscare:** the screen shows the name of the creature that got you ("AMARELO te pegou!" and so on), and a button "RECOMEÇAR".
- **Win:** at 6 AM the screen shows "6 AM 🎉" and "JOGAR DE NOVO".
- **Sprites:** in `sprites FNAF/` — amarelo.png, laranja.png, azul.png, vermelho.png (the creatures), caixa.png (the music box), bolinha.png (the puppet), susto.png (the jumpscare). The map is drawn in the page itself as SVG, not a photo. Replace a file keeping its name. In `sprites FNAF/salas/` each camera has its own JPEG picture (lado.jpeg, quintal.jpeg, fundos.jpeg, palco.jpeg), which fills the whole screen as that camera's background. If one is missing, the camera shows a plain black screen (there is no default picture any more). If a sprite is missing, a coloured block with the creature's name is shown.
- **Lantern button (touch screens only):** a white button, LANTERNA (segure), at the bottom-left. Hold it to turn the light on (window and right views) or off (office), the same as holding Control on a keyboard. Let go to turn it back. It shows only on touch screens (phones and tablets); on a computer it stays hidden and Control is used. The text of the game still says "Control" in some messages; the button does the same thing.
- **Does not:** save progress, have a menu of nights, or have the left-middle ventilation monitor yet. The black figure was removed (not in the game anymore). Sound: the sounds from the zip play (lantern, camera open and close, camera switch), but there is no sound for the creatures.
- **Needs confirmation:** see the "Needs confirmation" section at the end.

## Config (js/config.js)

- **Character folder and count**, **YouTube channel and key**, **music file and volume**, **the bot (name, photo, phrases)**, **retrospective: name, @ and subscribers for each year (`retrospectiva.anos`)**, **the days-without-posting character ranges (`tempoSemPostar`)**, **the hidden character's phrases (`escondido`)**, **menu items**. Changing a value here changes it on every page.

## Not done yet / not verified

- The penalty shootout and the tic-tac-toe are not in the menu. They wait for approval. The Troll and the FNAF are in Jogos.
- FNAF: the sprites in `sprites FNAF/` are placeholders (coloured figures with the name). The room pictures in `sprites FNAF/salas/` are in place (lado, quintal, fundos, palco, all .jpeg). The jumpscare is a placeholder too.
- FNAF: not played all the way through by a person. The mechanics were checked by scripted input and by running a whole night with no player input (the player died, as expected). The left-side monitor for ventilation and the "fix the camera" part were not built (see Needs confirmation).
- Troll: the request said "até 100 fases". There are 110 (10 written by hand + 100 generated). Phases 3 to 10 were not played through in testing; the generated phases were only checked for layout (every pit can be jumped, every spike stands on ground), not played.
- Troll phases 3 to 10 were not played through in testing. All 10 load without errors, but some may be too hard or unreachable until someone plays them.
- Firebase was removed from the site. The suggestions page was deleted. Online chess and tic-tac-toe now connect browser to browser (PeerJS). This needs the public PeerJS service and the unpkg CDN to be reachable, and it fails if a firewall blocks WebRTC.
- The YouTube key in the config is public in the code. It must be limited to the site's address (see LEIA-ME.txt).
- Character 4 is not used anywhere. Waiting for a decision.
- Tabs Lives and Playlists in Retrospectiva do nothing.
- Past subscriber counts are blank until filled in the config.
- Bobby Fischer phrases are free translations from community quote lists, not checked against original sources.
- Testing done (local browser): the Retrospectiva, the Vídeos page and the Início page load with live YouTube data (86 videos, 277 subscribers). The year names and counts change with the slider. The days-without-posting character changes with the days. The hidden character's speech bubble works. The FNAF page: light, battery, cameras, the window and door attacks, the 5-second hold, the music box and the jumpscare were checked by scripted input.
- Online play (PeerJS) was tested end to end in two browser tabs on this computer: tic-tac-toe moves both ways, and chess connects and passes a white move to black. Not tested on two different computers or networks.

## Needs confirmation

- FNAF: the camera rule. Earlier the creatures at the window and door could only kill you while the cameras were open. The latest request (7 seconds, ignored = jumpscare) replaced that: now they kill after 7 seconds whether the cameras are open or closed. If the camera rule should come back, say so.

- Whether "jogos online" meant online multiplayer (as built: chess and tic-tac-toe) or games that run in the browser (all three test games run in the browser).
- Whether the FIFA game should be a full match instead of a penalty shootout.
- Where character 4 should go.
- FNAF, as read from the sketch and the request: the office light is ON by default and holding Control turns it off (and recharges the battery in the dark). In the window and door views the screen is dark by default and holding Control lights it (costs battery). Tapping Control 4 times quickly sends the RED creature (window) away; the same for the YELLOW and ORANGE creatures at the door; the BLUE creature at the door needs the light held for 5 seconds. The creatures' paths are the black lines of the sketch.
- FNAF: the music box (caixa). If it runs empty and nobody winds it for 4 seconds, the "bolinha" (puppet) gets you: the message is "A bolinha te pegou!". The bolinha has no picture on screen; the jumpscare image (susto.png) is what you see. Whether the bolinha should have its own sprite is not decided.
- FNAF: which creature is the "different" one on the right. Built as BLUE (it can also come from the left, from FUNDOS). Not clear from the sketch.
- FNAF: the left-edge panel. The request was "reparar ventilação ou câmeras". Built as described above (breakdowns every 40–70 s, 4 clicks to repair, double battery drain while ventilation is broken). The actual rules of the repair were not in the request, so they are a first version to confirm.
- FNAF: the room of the sketch's green squares (CAM 1 LADO DE FORA, CAM 2 QUINTAL, CAM 3 FUNDOS, CAM 4 PALCO) are the four cameras. The minimap is drawn in the page from the sketch, not a photo.
- Retrospectiva 2026: name "vlm", @Marcossvlm. The count is live now (277 was the count of the moment); when the year ends, the request said to put 277 there, which the config does by typing 277 in `retrospectiva.anos` for 2026 (the `inscritos` field). Not done yet, because the request is ambiguous about the timing.

- **Music loading:** the background music (midia/musica.mp3, about 8 MB) is no longer downloaded when a page opens. It downloads when the visitor first clicks to play it.

## futi.html — FUTI 2014 (agora na aba Jogos)
- **Where:** aba Jogos, card "⚽ FUTI 2014". The game is the owner's file, changed only in the menu, the online, the music paths and the 3D removal.
- **Menu buttons:** PARTIDA RÁPIDA, ONLINE 1V1 / 2V2, COPA / MATA-MATA, TREINO, CO-OP 1V1, CO-OP 2V2 ONLINE, IA VS IA, PÊNALTIS. Each one opens its own screen. Images come from `futi imagens/` (quick, online, cup, training, coop, coopOnline, cpuvcpu, pens .jpg). A missing file leaves the button dark (no internet fallback now). The cards all have the same height.
- **ONLINE 1V1 / 2V2:** opens "MODO ONLINE" alone. Nothing starts in the background. Host creates the room, guest joins with the code, both pick a side, INICIAR PARTIDA starts on both screens. Tested in two tabs on one computer.
- **Match mode:** the menu resets the match type on each card, so an IA VS IA does not leak into the next Partida Rápida.
- **Music:** read from `futi musicas/`. Present: Menu1, Menu2, Menu3 (.mp3). **Missing:** Campo, Torcida, Mcampo1, Mcampo2, Mcampo3, Gol, Timequetomougol (.mp3).
- **3D:** the REMATCH 3D screen was removed from the page, and the three.js library is no longer loaded from the internet. The 3D code still exists in the file but cannot be opened. Deleting it entirely is a separate job.
- **Touch (phones):** when the games page (jogos.html) is opened on a touch screen and the player has not saved FUTI settings yet, the page turns on the touch controller of FUTI ("Celular" for Player 1). Phones show the on-screen controls: a joystick and buttons for pass, shot, lob, dribble, switch and sprint. The game file futi.html was not changed for this. Only the link from the games page does this; opening futi.html directly does not turn it on. The player can change the control in the game's settings.
- **Not verified:** a real phone, 2v2 online, play over a real network, a full match.
- **Known:** the older patch layers in the file are many; only what showed up in tests was fixed.
