const paises = [

    {
        nome: "Brasil",
        cidade: "Brasília • Horário de Brasília",
        bandeira: "img/bandeiras/brasil.png",
        fuso: "America/Sao_Paulo",
        imagem: "img/brasil.jpg"
    },

    {
        nome: "Estados Unidos",
        cidade: "Nova York • Eastern Time",
        bandeira: "img/bandeiras/estados-unidos.png",
        fuso: "America/New_York",
        imagem: "img/estados-unidos.jpg"
    },

    {
        nome: "Inglaterra",
        cidade: "Londres • Greenwich Mean Time",
        bandeira: "img/bandeiras/inglaterra.png",
        fuso: "Europe/London",
        imagem: "img/inglaterra.jpg"
    },

    {
        nome: "China",
        cidade: "Pequim • China Standard Time",
        bandeira: "img/bandeiras/china.png",
        fuso: "Asia/Shanghai",
        imagem: "img/china.jpg"
    }

];


const background =
    document.getElementById("background");

const country =
    document.getElementById("country");

const city =
    document.getElementById("city");

const clock =
    document.getElementById("clock");

const date =
    document.getElementById("date");

const timezone =
    document.getElementById("timezone");

const dots =
    document.getElementById("dots");

const cards =
    document.getElementById("cards");

const year =
    document.getElementById("year");


let paisAtual = 0;

let intervaloCarrossel = null;

const TEMPO_CARROSSEL = 7000;


function carregarImagens() {

    paises.forEach(function(pais) {

        const fundo =
            new Image();

        fundo.src =
            pais.imagem;


        const bandeira =
            new Image();

        bandeira.src =
            pais.bandeira;

    });

}


function criarCards() {

    cards.innerHTML = "";


    paises.forEach(function(pais, indice) {


        const card =
            document.createElement("article");


        card.className =
            "card";


        if (indice === paisAtual) {

            card.classList.add("active");

        }


        card.innerHTML = `

            <div class="card-flag">

                <img
                    src="${pais.bandeira}"
                    alt="Bandeira do ${pais.nome}"
                >

            </div>


            <div class="card-info">

                <strong>
                    ${pais.nome}
                </strong>

                <p>
                    ${pais.cidade.split(" • ")[0]}
                </p>

            </div>

        `;


        card.addEventListener(
            "click",
            function() {

                mostrarPais(indice);

                reiniciarCarrossel();

            }
        );


        card.setAttribute(
            "role",
            "button"
        );


        card.setAttribute(
            "tabindex",
            "0"
        );


        card.setAttribute(
            "aria-label",
            "Mostrar horário de " +
            pais.nome
        );


        card.addEventListener(
            "keydown",
            function(evento) {

                if (
                    evento.key === "Enter" ||
                    evento.key === " "
                ) {

                    evento.preventDefault();

                    mostrarPais(indice);

                    reiniciarCarrossel();

                }

            }
        );


        cards.appendChild(card);

    });

}


function criarIndicadores() {

    dots.innerHTML = "";


    paises.forEach(
        function(pais, indice) {


            const botao =
                document.createElement("button");


            botao.className =
                "dot";


            botao.type =
                "button";


            botao.setAttribute(
                "aria-label",
                "Selecionar " +
                pais.nome
            );


            if (indice === paisAtual) {

                botao.classList.add(
                    "active"
                );

            }


            botao.addEventListener(
                "click",
                function() {

                    mostrarPais(indice);

                    reiniciarCarrossel();

                }
            );


            dots.appendChild(botao);

        }
    );

}


function mostrarPais(indice) {


    paisAtual =
        (
            indice +
            paises.length
        )
        %
        paises.length;


    const pais =
        paises[paisAtual];


    background.style.backgroundImage =
        'url("' +
        pais.imagem +
        '")';


    country.textContent =
        pais.nome;


    city.textContent =
        pais.cidade;


    timezone.textContent =
        pais.fuso;


    criarCards();


    criarIndicadores();


    atualizarRelogio();

}


function obterHorarioPais(fuso) {


    const agora =
        new Date();


    const partes =
        new Intl.DateTimeFormat(
            "pt-BR",
            {

                timeZone: fuso,

                hour: "2-digit",

                minute: "2-digit",

                second: "2-digit",

                hour12: false

            }
        ).formatToParts(agora);


    let hora = "00";

    let minuto = "00";

    let segundo = "00";


    partes.forEach(
        function(parte) {


            if (
                parte.type === "hour"
            ) {

                hora =
                    parte.value;

            }


            if (
                parte.type === "minute"
            ) {

                minuto =
                    parte.value;

            }


            if (
                parte.type === "second"
            ) {

                segundo =
                    parte.value;

            }

        }
    );


    if (hora === "24") {

        hora = "00";

    }


    return {

        hora: hora,

        minuto: minuto,

        segundo: segundo

    };

}


function obterDataPais(fuso) {


    const agora =
        new Date();


    const partes =
        new Intl.DateTimeFormat(
            "en-US",
            {

                timeZone: fuso,

                year: "numeric",

                month: "2-digit",

                day: "2-digit"

            }
        ).formatToParts(agora);


    let dia = "01";

    let mes = "01";

    let ano = "2000";


    partes.forEach(
        function(parte) {


            if (
                parte.type === "day"
            ) {

                dia =
                    parte.value;

            }


            if (
                parte.type === "month"
            ) {

                mes =
                    parte.value;

            }


            if (
                parte.type === "year"
            ) {

                ano =
                    parte.value;

            }

        }
    );


    return new Date(
        ano +
        "-" +
        mes +
        "-" +
        dia +
        "T12:00:00"
    );

}


function atualizarRelogio() {


    const pais =
        paises[paisAtual];


    try {


        const horario =
            obterHorarioPais(
                pais.fuso
            );


        clock.textContent =
            horario.hora +
            ":" +
            horario.minuto +
            ":" +
            horario.segundo;


        const dataPais =
            obterDataPais(
                pais.fuso
            );


        const dataFormatada =
            new Intl.DateTimeFormat(
                "pt-BR",
                {

                    weekday: "long",

                    day: "2-digit",

                    month: "long",

                    year: "numeric",

                    timeZone: pais.fuso

                }
            ).format(dataPais);


        date.textContent =
            dataFormatada;


        document.title =
            horario.hora +
            ":" +
            horario.minuto +
            ":" +
            horario.segundo +
            " • " +
            pais.nome;


    }
    catch (erro) {


        console.error(
            "Erro ao atualizar relógio:",
            erro
        );


    }

}


function iniciarCarrossel() {


    clearInterval(
        intervaloCarrossel
    );


    intervaloCarrossel =
        setInterval(
            function() {


                mostrarPais(
                    paisAtual + 1
                );


            },
            TEMPO_CARROSSEL
        );

}


function reiniciarCarrossel() {


    clearInterval(
        intervaloCarrossel
    );


    iniciarCarrossel();

}


document.addEventListener(
    "visibilitychange",
    function() {


        if (document.hidden) {


            clearInterval(
                intervaloCarrossel
            );


        }
        else {


            reiniciarCarrossel();

            atualizarRelogio();


        }

    }
);


document.addEventListener(
    "keydown",
    function(evento) {


        if (
            evento.key === "ArrowRight"
        ) {


            mostrarPais(
                paisAtual + 1
            );


            reiniciarCarrossel();


        }


        if (
            evento.key === "ArrowLeft"
        ) {


            mostrarPais(
                paisAtual - 1
            );


            reiniciarCarrossel();


        }

    }
);


let toqueInicialX = 0;

let toqueFinalX = 0;


document.addEventListener(
    "touchstart",
    function(evento) {


        if (
            evento.changedTouches.length > 0
        ) {


            toqueInicialX =
                evento.changedTouches[0]
                    .screenX;


        }

    },
    {
        passive: true
    }
);


document.addEventListener(
    "touchend",
    function(evento) {


        if (
            evento.changedTouches.length > 0
        ) {


            toqueFinalX =
                evento.changedTouches[0]
                    .screenX;


        }


        analisarSwipe();


    },
    {
        passive: true
    }
);


function analisarSwipe() {


    const distancia =
        toqueFinalX -
        toqueInicialX;


    if (
        Math.abs(distancia) < 60
    ) {

        return;

    }


    if (distancia < 0) {


        mostrarPais(
            paisAtual + 1
        );


        reiniciarCarrossel();


    }
    else {


        mostrarPais(
            paisAtual - 1
        );


        reiniciarCarrossel();


    }

}


year.textContent =
    new Date().getFullYear();


carregarImagens();


criarCards();


criarIndicadores();


mostrarPais(0);


iniciarCarrossel();


setInterval(
    atualizarRelogio,
    250
);


console.log(
    "Hora Certa iniciado com sucesso."
);