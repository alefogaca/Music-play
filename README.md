# 🎵 Music Player — Alex.

Player de música web com vídeos de fundo sincronizados, capas de álbum dinâmicas e citações de artistas. O site combina um player de áudio funcional com uma experiência visual imersiva, trocando o vídeo de fundo conforme a música é carregada.

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)

---

## 🎯 Sobre o Projeto

Este projeto é um **player de música web** construído com HTML, CSS e JavaScript puro. Ele permite reproduzir uma lista de músicas (MP3/M4A), exibe informações da faixa (artista, nome, capa), uma barra de progresso interativa e troca automaticamente o vídeo de fundo da seção principal de acordo com a música selecionada.

O visual é minimalista e escuro, com tipografia serifada (`Gupter`), ícones do Font Awesome e Boxicons, e um layout responsivo para dispositivos móveis.

---

## ✨ Funcionalidades

- 🎧 **Player de áudio completo** — play, pause, próxima, anterior e busca na barra de progresso.
- 🎬 **Vídeos de fundo sincronizados** — cada música possui um vídeo correspondente que é ativado com animação `clip-path`.
- 🖼️ **Capa do álbum dinâmica** — a imagem de capa é atualizada conforme a música carregada.
- ⏱️ **Barra de progresso interativa** — clique para avançar/retroceder no tempo da música.
- 🔁 **Loop automático** — ao terminar uma música, a próxima é reproduzida automaticamente.
- 📱 **Menu responsivo** — botão hambúrguer que abre um menu lateral em telas menores que `1040px`.
- 💬 **Citações dinâmicas** — botões (via `musica.js`) que alteram o texto de título e parágrafo da seção home.
- 🎲 **Reprodução aleatória** — função auxiliar em `musica.js` que escolhe uma música aleatória da lista.
- 🌐 **Links sociais** — ícone do Instagram no canto direito.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição |
|---|---|
| **HTML5** | Estrutura semântica da página |
| **CSS3** | Estilização, animações (`@keyframes rotate`), `clip-path`, flexbox e media queries |
| **JavaScript (ES6+)** | Lógica do player, manipulação de DOM, eventos e estado |
| **Font Awesome 6.6 / 6.7** | Ícones de controle (play, pause, next, prev) |
| **Boxicons 2.1.4** | Ícone do Instagram |
| **Google Fonts** | `Gupter`, `Grenze Gotisch`, `Montserrat`, `Oswald`, `Nunito`, `Parkinsans`, `Poppins`, `Squada One` |
| **Bootstrap 5.3.3 (JS)** | Incluído via CDN (não utilizado diretamente) |
| **Magnific Popup 1.2.0 (CSS)** | Incluído via CDN (não utilizado diretamente) |
