
const paragrafo=document.getElementById('paragrafo')
const menuBt=document.querySelector(".menu-btn");
const navigation=document.querySelector(".navigation");
const audio=document.getElementById('audio');
const botaoMusica=document.getElementById('som')
let musicaAtual=0;
menuBt.addEventListener('click',()=>{
    menuBt.classList.toggle('active');
    navigation.classList.toggle('active');
})


const btns =document.querySelectorAll(".nav-btn");
const slides =document.querySelectorAll(".video-slide");

var sliderNav=function(manual){
    btns.forEach((btn)=>{
        btn.classList.remove('active')
    })
    slides.forEach((slide)=>{
        slide.classList.remove('active')
    })
    btns[manual].classList.add("active")
    slides[manual].classList.add("active")
}
btns.forEach((btn,i)=>{
    btn.addEventListener("click",()=>{
        sliderNav(i) 
    })
})

const musics=[
    "som/som-1.mp3",
    "som/som-2.mp3",
    "som/som-3.mp3",
    "som/som-5.mp3",
    "som/som-6.mp3",
    "som/som-7.mp3",
]

function escolherMusicaAleatoria() {
    const indiceAleatorio = Math.floor(Math.random() * musics.length);
    return musics[indiceAleatorio];
}

function tocarMusica(){
    const musicaSelecionada = escolherMusicaAleatoria();
    audio.src = musicaSelecionada;
    audio.play()
}
botaoMusica.addEventListener("click", () => {
    if (audio.paused) {
        tocarMusica();
    }   else {
      audio.pause();
    }
});

tocarMusica.loop=true

