/*==========================================
    PROJETO CANDY ❤️
==========================================*/

const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope");

const letter = document.getElementById("letter");

const typing = document.getElementById("typing");

const message = document.getElementById("message");

const btnLove = document.getElementById("love");
const btnHug = document.getElementById("hug");
const btnCare = document.getElementById("care");
const btnSurprise = document.getElementById("surprise");

/*==========================================
    TEXTO DA CARTA
==========================================*/

const carta = `

Oi Candy ❤️

Hoje eu só queria te lembrar do quanto sua amizade é importante para mim.

Obrigado por cada conversa, cada risada e cada momento compartilhado.

Você é uma pessoa muito especial, gentil e dona de um coração enorme.

Que Deus continue iluminando seus passos, realizando seus sonhos e enchendo sua vida de paz, alegria e muito amor.

Continue sendo essa pessoa incrível que espalha luz por onde passa.

Espero que este pequeno presente consiga transmitir um pouquinho da gratidão que sinto por ter conhecido você.

Feliz Dia da Amizade!

Com carinho,

Dani ❤️

`;

let indice = 0;

/*==========================================
    ABRIR CARTA
==========================================*/

envelope.addEventListener("click", abrirCarta);

function abrirCarta(){

    intro.style.display="none";

    letter.classList.remove("hidden");

    letter.classList.add("fade");

    escrever();

}

/*==========================================
    DIGITAÇÃO
==========================================*/

function escrever(){

    if(indice < carta.length){

        typing.innerHTML += carta.charAt(indice);

        indice++;

        setTimeout(escrever,30);

    }

}
/*==========================================
    FRASES ALEATÓRIAS
==========================================*/

const frases = [

"❤️ Sua amizade é um presente.",

"🌸 Obrigado por iluminar tantos dias.",

"💖 Você merece toda felicidade do mundo.",

"✨ Nunca deixe de sorrir.",

"🌷 Continue sendo essa pessoa maravilhosa.",

"💕 Você faz diferença na vida das pessoas.",

"🙏 Que Deus continue cuidando de você."

];

/*==========================================
    CRIAR CORAÇÃO
==========================================*/

function criarCoracao(cor){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.color = cor;

    heart.style.left = Math.random()*window.innerWidth+"px";

    heart.style.top = (window.innerHeight-40)+"px";

    heart.style.fontSize =
        (18 + Math.random()*22)+"px";

    heart.style.transform =
        `rotate(${Math.random()*360}deg)`;

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },3000);

}

/*==========================================
    EXPLOSÃO
==========================================*/

function explosao(cor){

    for(let i=0;i<25;i++){

        setTimeout(()=>{

            criarCoracao(cor);

        },i*60);

    }

    message.innerHTML =
        frases[
            Math.floor(
                Math.random()*frases.length
            )
        ];

}

/*==========================================
    BOTÕES
==========================================*/

btnLove.addEventListener("click",()=>{

    explosao("#ff1744");

});

btnHug.addEventListener("click",()=>{

    explosao("#ff66cc");

});

btnCare.addEventListener("click",()=>{

    explosao("#9c27b0");

});
/*==========================================
    CHUVA DE AMOR
==========================================*/

function chuvaDeAmor(){

    const cores=[

        "#ff1744",

        "#ff4d88",

        "#ff66cc",

        "#ff80ab",

        "#e91e63",

        "#9c27b0"

    ];

    for(let i=0;i<160;i++){

        setTimeout(()=>{

            criarCoracao(

                cores[
                    Math.floor(
                        Math.random()*cores.length
                    )
                ]

            );

        },i*22);

    }

}

/*==========================================
    ESTRELAS
==========================================*/

function criarEstrela(){

    const estrela=document.createElement("div");

    estrela.className="star";

    estrela.innerHTML="✨";

    estrela.style.left=Math.random()*window.innerWidth+"px";

    estrela.style.top=Math.random()*window.innerHeight+"px";

    estrela.style.fontSize=(10+Math.random()*18)+"px";

    document.body.appendChild(estrela);

    setTimeout(()=>{

        estrela.remove();

    },2000);

}

/*==========================================
    PÉTALAS
==========================================*/

function criarPetala(){

    const petala=document.createElement("div");

    petala.className="petal";

    petala.innerHTML="🌸";

    petala.style.left=Math.random()*window.innerWidth+"px";

    petala.style.top="-40px";

    petala.style.fontSize=(18+Math.random()*12)+"px";

    document.body.appendChild(petala);

    setTimeout(()=>{

        petala.remove();

    },8000);

}

/*==========================================
    CONFETES
==========================================*/

function confetes(){

    const emojis=[

        "💖",

        "💕",

        "💗",

        "💓",

        "💝",

        "✨",

        "❤️"

    ];

    for(let i=0;i<90;i++){

        setTimeout(()=>{

            const c=document.createElement("div");

            c.style.position="fixed";

            c.style.left=Math.random()*window.innerWidth+"px";

            c.style.top="-50px";

            c.style.fontSize=(18+Math.random()*18)+"px";

            c.style.pointerEvents="none";

            c.style.zIndex="99999";

            c.innerHTML=

                emojis[

                    Math.floor(

                        Math.random()*emojis.length

                    )

                ];

            c.style.transition="all 5s linear";

            document.body.appendChild(c);

            requestAnimationFrame(()=>{

                c.style.top=window.innerHeight+50+"px";

                c.style.transform=

                    `rotate(${Math.random()*720}deg)`;

            });

            setTimeout(()=>{

                c.remove();

            },5000);

        },i*35);

    }

}

/*==========================================
    BOTÃO SURPRESA
==========================================*/

btnSurprise.addEventListener("click",()=>{

    chuvaDeAmor();

    confetes();

    for(let i=0;i<45;i++){

        setTimeout(criarEstrela,i*60);

    }

    for(let i=0;i<25;i++){

        setTimeout(criarPetala,i*300);

    }

   message.innerHTML=

`💖 Obrigado por tudo, Candy! 💖`;

message.animate(

[

{opacity:0},

{opacity:1}

],

{

duration:1200

}

);

});
/*==========================================
    CORAÇÕES FLUTUANDO
==========================================*/

const coresAutomaticas = [

    "#ff4d88",
    "#ff7eb3",
    "#ff99cc",
    "#ff1744",
    "#ff66cc",
    "#e91e63"

];

function coracaoAutomatico(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.top = (window.innerHeight + 30) + "px";

    heart.style.fontSize =
        (12 + Math.random()*18) + "px";

    heart.style.color =
        coresAutomaticas[
            Math.floor(Math.random()*coresAutomaticas.length)
        ];

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },3500);

}

/*==========================================
    INICIAR FUNDO
==========================================*/

setInterval(coracaoAutomatico,700);

/*==========================================
    PARTÍCULAS
==========================================*/

function criarParticula(){

    const p=document.createElement("div");

    p.innerHTML="✨";

    p.style.position="fixed";

    p.style.left=Math.random()*window.innerWidth+"px";

    p.style.top=Math.random()*window.innerHeight+"px";

    p.style.fontSize=(8+Math.random()*10)+"px";

    p.style.opacity=".5";

    p.style.pointerEvents="none";

    p.style.zIndex="-5";

    document.body.appendChild(p);

    setTimeout(()=>{

        p.remove();

    },2500);

}

setInterval(criarParticula,500);

/*==========================================
    FIM DA DIGITAÇÃO
==========================================*/

const finalizar = setInterval(()=>{

    if(indice >= carta.length){

        clearInterval(finalizar);

        setTimeout(()=>{

            message.innerHTML =

            "💖 Espero que este pequeno presente consiga arrancar um sorriso do seu rosto. Feliz Dia da Amizade! 💖";

            chuvaDeAmor();

        },1200);

    }

},300);

/*==========================================
    REDIMENSIONAMENTO
==========================================*/

window.addEventListener("resize",()=>{

    document.querySelectorAll(".heart").forEach(h=>{

        h.remove();

    });

});

/*==========================================
    MÚSICA (OPCIONAL)

    Crie a pasta:

    audio/

    Coloque:

    musica.mp3

    Depois descomente abaixo.
==========================================*/

/*

const musica = new Audio("audio/musica.mp3");

musica.loop = true;

document.addEventListener("click",()=>{

    musica.play();

},{once:true});

*/

/*==========================================
    MENSAGEM FINAL
==========================================*/

console.log(

"Projeto Candy carregado com sucesso ❤️"

);
const inicio = new Date("2024-07-24");

function atualizarContador(){

    const hoje = new Date();

    const dias = Math.floor(

        (hoje-inicio)/(1000*60*60*24)

    );

    document.getElementById("contador").innerHTML=

    `❤️ Nossa amizade já iluminou ${dias} dias ❤️`;

}
const musica = document.getElementById("musica");

document.getElementById("music").addEventListener("click", () => {

    if (musica.paused) {
        musica.play();
        document.getElementById("music").innerHTML = "⏸️ Pausar música";
    } else {
        musica.pause();
        document.getElementById("music").innerHTML = "🎵 Tocar música";
    }

});
atualizarContador();