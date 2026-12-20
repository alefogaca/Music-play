🎵 Alex. — Music Player
Um player de música interativo com vídeos de fundo em tela cheia, capas de álbum dinâmicas e citações de artistas e filósofos. O projeto combina HTML, CSS e JavaScript puro para criar uma experiência imersiva de audição musical.

📸 Visão Geral
O site apresenta:

Player de música completo com controles de play/pause, anterior/próxima, barra de progresso clicável e exibição de tempo.

Vídeos de fundo em tela cheia que mudam automaticamente conforme a música selecionada.

Capas de álbum exibidas em um disco animado que gira enquanto a música toca.

Citações dinâmicas de artistas como Kendrick Lamar, Tyler The Creator e Kanye West, além de filósofos como Nietzsche, Pascal, Clarice Lispector, Bukowski e Platão.

Design responsivo com menu hambúrguer para dispositivos móveis.

Ícones de redes sociais (Instagram) com efeito hover.

🗂️ Estrutura do Projeto
text
/
├── index.html          # Estrutura principal da página
├── style.css           # Estilos e animações
├── main.js             # Lógica do player de música
├── musica.js           # Lógica de navegação, vídeos e citações
├── img/                # Imagens (capas, ícones do menu)
│   ├── menu.png
│   ├── Close.png
│   ├── lamar.jpg
│   ├── TYLER.jpg
│   ├── kendrick.jpg
│   ├── images.png
│   ├── yeezy.gif
│   └── power.jpg
├── som/                # Arquivos de áudio
│   ├── som-1.mp3
│   ├── som-2.m4a
│   ├── som-3.mp3
│   ├── som-5.mp3
│   ├── som-6.mp3
│   └── som-7.mp3
└── video/              # Vídeos de fundo
    ├── video-2.mp4
    ├── video-3.mp4
    ├── video-6.mp4
    ├── video-7.mp4
    ├── video-8.mp4
    └── video-9.mp4
🚀 Tecnologias Utilizadas
HTML5 — Estrutura semântica e elementos 
<video>
 e <audio>.

CSS3 — Estilização, animações (@keyframes), clip-path, flexbox e media queries.

JavaScript (Vanilla) — Controle do player, troca de vídeos, citações e menu mobile.

Font Awesome 6 — Ícones de controle (play, pause, avançar, voltar).

Boxicons — Ícone do Instagram.

Google Fonts — Fontes Gupter, Grenze Gotisch, Montserrat, Oswald, Nunito, Parkinsans, Poppins e Squada One.

⚙️ Funcionalidades
🎧 Player de Música
Lista de músicas definida em main.js com nome, artista, arquivo de áudio, capa e vídeo correspondente.

Play/Pause com alternância de ícone.

Próxima/Anterior com navegação circular (volta ao início após a última).

Barra de progresso clicável para buscar uma posição específica na música.

Exibição de tempo no formato MM:SS - MM:SS.

Capa do álbum que gira (@keyframes rotate) enquanto a música está tocando.

🎬 Vídeos de Fundo
Cada música está associada a um vídeo de fundo (atributo 
data-video
).

Ao trocar de música, o vídeo correspondente é ativado com uma animação de clip-path: circle().

Vídeos são mutados e em loop para não interferir no áudio.

📝 Citações Dinâmicas
Botões (não visíveis no HTML atual, mas referenciados em musica.js) permitem trocar a citação exibida no topo da página.

Citações disponíveis:

"O amor não tem meio termo ou ele te salva ou ele te destrói" — Nitz

"O coração tem suas razões que a própria razão discorda" — Pascal

"Ninguém foi ensinado a viver, estamos todos improvisando" — Clarice Lispector

"Há pessoas inesquecíveis e para isso não há cura" — Bukowski

"É difícil esperar por algo que talvez nunca aconteça" — Platão

📱 Responsividade
Em telas menores que 1040px:

O menu de navegação se transforma em um menu hambúrguer com fundo semitransparente.

Os itens de navegação são exibidos em um cartão branco centralizado.

O botão de menu alterna entre os ícones menu.png e Close.png.

🔗 Redes Sociais
Link para o Instagram (@alex234x8) com ícone que aumenta de escala e muda de cor ao passar o mouse.

🛠️ Como Executar
Clone o repositório ou baixe os arquivos.

Certifique-se de que as pastas img/, som/ e video/ contenham os arquivos referenciados no código.

Abra o arquivo index.html em um navegador moderno (Chrome, Firefox, Edge).

Nota: Alguns navegadores bloqueiam a reprodução automática de áudio/vídeo sem interação do usuário. Clique no botão de play para iniciar.

🎨 Personalização
Adicionar novas músicas
Edite o array songsList em main.js:

javascript
{
    name: "Nome da Música",
    artist: "Nome do Artista",
    src: "som/arquivo.mp3",
    cover: "img/capa.jpg",
    video: "video/video-x.mp4"
}
Adicione também o elemento <video> correspondente no index.html com o atributo data-video="video-x.mp4".

Alterar citações
Edite os blocos de evento em musica.js ou adicione novos botões no HTML com os IDs mudar-1, mudar-2, etc.

Modificar cores e fontes
As cores principais estão definidas em style.css:

Fundo: #000000

Barra de progresso: #1db954 (verde Spotify)

Botão de play: #2ac05f

Destaque hover: #0ef (ciano)

⚠️ Observações e Limitações
O código contém pequenos erros de digitação que podem ser corrigidos:

main.js: artistName.innerText = artist; e musicName.innerText = name; estão invertidos em relação à lógica esperada (o artista é exibido como nome da música e vice-versa).

style.css: font-size: 16 px; (espaço extra) e .menu-btn.actove (deveria ser active).

musica.js: botaoMusica referencia um elemento #som que não existe no HTML atual; os botões mudar-1 a mudar-5 também não estão presentes no HTML.

O player usa new Audio() em main.js e um elemento <audio id="audio"> em musica.js, criando dois sistemas de áudio independentes. Recomenda-se unificar a lógica.

Os vídeos de fundo são carregados com autoplay muted loop, mas podem não funcionar em todos os navegadores sem interação do usuário.
