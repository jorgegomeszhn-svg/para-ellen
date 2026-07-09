let musicaIniciada = false;



// =========================
// ABRIR PRESENTE
// =========================


function abrirSite(){


    const entrada = document.getElementById("entrada");

    const site = document.getElementById("site");

    const musica = document.getElementById("musica");



    // animação da entrada saindo

    entrada.style.transition = "1.8s ease";

    entrada.style.opacity = "0";

    entrada.style.transform =
    "scale(1.15)";



    criarChuvaDeCoracoes();




    setTimeout(()=>{


        entrada.style.display = "none";


        site.style.display = "block";


        site.style.animation =
        "aparecer 1.5s ease";



    },1800);







    // música

    if(!musicaIniciada){


        musica.volume = 0;



        musica.play()
        .then(()=>{


            aumentarVolume(musica);


        })
        .catch(()=>{


            console.log(
            "O navegador bloqueou o áudio."
            );


        });



        musicaIniciada = true;


    }


}









// =========================
// VOLUME SUAVE
// =========================


function aumentarVolume(audio){


    let volume = 0;



    const intervalo = setInterval(()=>{


        volume += 0.02;



        if(volume >= 0.45){


            volume = 0.45;


            clearInterval(intervalo);


        }



        audio.volume = volume;



    },100);



}









// =========================
// CARTAS
// =========================


function abrirCarta(carta){



    const estavaAberta =
    carta.classList.contains("aberta");



    document.querySelectorAll(".carta")
    .forEach(item=>{


        item.classList.remove("aberta");


    });





    if(!estavaAberta){


        carta.classList.add("aberta");


    }



}









// =========================
// CORAÇÕES
// =========================


function criarCoracao(){



    const coracao =
    document.createElement("div");



    coracao.className="coracao";


    coracao.innerHTML="❤️";



    coracao.style.left =
    Math.random()*100 + "vw";



    coracao.style.fontSize =
    Math.random()*20 + 20 + "px";



    coracao.style.animationDuration =
    Math.random()*3 + 4 + "s";



    document.body.appendChild(coracao);




    setTimeout(()=>{


        coracao.remove();


    },7000);



}









// =========================
// CHUVA DE CORAÇÕES
// =========================


function criarChuvaDeCoracoes(){



    let quantidade = 0;



    const intervalo =
    setInterval(()=>{


        criarCoracao();


        quantidade++;



        if(quantidade >= 35){


            clearInterval(intervalo);


        }



    },120);



}









// =========================
// CORAÇÕES DURANTE O SITE
// =========================


setInterval(()=>{


    const site =
    document.getElementById("site");



    if(site.style.display === "block"){


        criarCoracao();


    }



},5000);