/* =========================================
   HORA CERTA
   RELÓGIO MUNDIAL
========================================= */


/* =========================================
   PAÍSES
========================================= */

const paises = [

    {

        nome: "Brasil",

        cidade:
            "Brasília • Horário de Brasília",

        bandeira: "🇧🇷",

        fuso:
            "America/Sao_Paulo",

        imagem:
            "img/brasil.jpg"

    },

    {

        nome:
            "Estados Unidos",

        cidade:
            "Nova York • Eastern Time",

        bandeira: "🇺🇸",

        fuso:
            "America/New_York",

        imagem:
            "img/estados-unidos.jpg"

    },

    {

        nome:
            "Inglaterra",

        cidade:
            "Londres • Greenwich Mean Time",

        bandeira: "🇬🇧",

        fuso:
            "Europe/London",

        imagem:
            "img/inglaterra.jpg"

    },

    {

        nome:
            "China",

        cidade:
            "Pequim • China Standard Time",

        bandeira: "🇨🇳",

        fuso:
            "Asia/Shanghai",

        imagem:
            "img/china.jpg"

    }

];


/* =========================================
   ELEMENTOS
========================================= */

const background =
    document.getElementById(
        "background"
    );

const flag =
    document.getElementById(
        "flag"
    );

const country =
    document.getElementById(
        "country"
    );

const city =
    document.getElementById(
        "city"
    );

const clock =
    document.getElementById(
        "clock"
    );

const date =
    document.getElementById(
        "date"
    );

const timezone =
    document.getElementById(
        "timezone"
    );

const dots =
    document.getElementById(
        "dots"
    );

const cards =
    document.getElementById(
        "cards"
    );

const year =
    document.getElementById(
        "year"
    );


/* =========================================
   VARIÁVEIS
========================================= */

let paisAtual = 0;

let intervaloCarrossel;


/* =========================================
   FORMATADORES
========================================= */

const formatarHora =
    new Intl.DateTimeFormat(
        "pt-BR",
        {

            hour:
                "2-digit",

            minute:
                "2-digit",

            second:
                "2-digit",

            hour12:
                false

        }
    );


/* =========================================
   CRIAR CARDS
========================================= */

function criarCards() {

    cards.innerHTML = "";


    paises.forEach(
        (pais, indice) => {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "card";


            if (
                indice === paisAtual
            ) {

                card.classList.add(
                    "active"
                );

            }


            card.innerHTML = `

                <span class="card-flag">
                    ${pais.bandeira}
                </span>

                <strong>
                    ${pais.nome}
                </strong>

                <p>
                    ${pais.cidade.split(" • ")[0]}
                </p>

            `;


            card.addEventListener(
                "click",
                () => {

                    mostrarPais(
                        indice
                    );

                    reiniciarCarrossel();

                }
            );


            cards.appendChild(
                card
            );

        }
    );

}


/* =========================================
   CRIAR INDICADORES
========================================= */

function criarIndicadores() {

    dots.innerHTML = "";


    paises.forEach(
        (pais, indice) => {

            const botao =
                document.createElement(
                    "button"
                );


            botao.className =
                "dot";


            botao.setAttribute(
                "aria-label",
                pais.nome
            );


            if (
                indice === paisAtual
            ) {

                botao.classList.add(
                    "active"
                );

            }


            botao.addEventListener(
                "click",
                () => {

                    mostrarPais(
                        indice
                    );

                    reiniciarCarrossel();

                }
            );


            dots.appendChild(
                botao
            );

        }
    );

}


/* =========================================
   MOSTRAR PAÍS
========================================= */

function mostrarPais(indice) {

    paisAtual =
        (indice + paises.length)
        % paises.length;


    const pais =
        paises[paisAtual];


    /* FUNDO */

    background.style.backgroundImage =
        `url("${pais.imagem}")`;


    /* INFORMAÇÕES */

    flag.textContent =
        pais.bandeira;


    country.textContent =
        pais.nome;


    city.textContent =
        pais.cidade;


    timezone.textContent =
        pais.fuso;


    /* ATUALIZA INTERFACE */

    criarCards();

    criarIndicadores();

    atualizarRelogio();

}


/* =========================================
   ATUALIZAR RELÓGIO
========================================= */

function atualizarRelogio() {

    const pais =
        paises[paisAtual];


    const agora =
        new Date();


    try {

        const partes =
            new Intl.DateTimeFormat(
                "pt-BR",
                {

                    timeZone:
                        pais.fuso,

                    hour:
                        "2-digit",

                    minute:
                        "2-digit",

                    second:
                        "2-digit",

                    hour12:
                        false

                }
            ).formatToParts(
                agora
            );


        let hora = "00";
        let minuto = "00";
        let segundo = "00";


        partes.forEach(
            parte => {

                if (
                    parte.type ===
                    "hour"
                ) {

                    hora =
                        parte.value;

                }


                if (
                    parte.type ===
                    "minute"
                ) {

                    minuto =
                        parte.value;

                }


                if (
                    parte.type ===
                    "second"
                ) {

                    segundo =
                        parte.value;

                }

            }
        );


        clock.textContent =
            `${hora}:${minuto}:${segundo}`;


        /* DATA */

        const dataPais =
            new Date(
                agora.toLocaleString(
                    "en-US",
                    {

                        timeZone:
                            pais.fuso

                    }
                )
            );


        const dataFormatada =
            new Intl.DateTimeFormat(
                "pt-BR",
                {

                    weekday:
                        "long",

                    day:
                        "2-digit",

                    month:
                        "long",

                    year:
                        "numeric"

                }
            ).format(
                dataPais
            );


        date.textContent =
            dataFormatada;


        /* TÍTULO */

        document.title =
            `${hora}:${minuto}:${segundo} • ${pais.nome}`;

    }

    catch (erro) {

        console.error(
            "Erro ao obter horário:",
            erro
        );

    }

}


/* =========================================
   CARROSSEL AUTOMÁTICO
========================================= */

function iniciarCarrossel() {

    intervaloCarrossel =
        setInterval(
            () => {

                mostrarPais(
                    paisAtual + 1
                );

            },

            7000
        );

}


/* =========================================
   REINICIAR CARROSSEL
========================================= */

function reiniciarCarrossel() {

    clearInterval(
        intervaloCarrossel
    );


    iniciarCarrossel();

}


/* =========================================
   ANO
========================================= */

year.textContent =
    new Date().getFullYear();


/* =========================================
   INICIALIZAÇÃO
========================================= */

mostrarPais(0);

iniciarCarrossel();


/* =========================================
   ATUALIZAÇÃO DO RELÓGIO
========================================= */

setInterval(
    atualizarRelogio,
    250
);

/* =========================================
   SUPORTE PARA CELULAR
========================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        if (
            document.hidden
        ) {

            clearInterval(
                intervaloCarrossel
            );

        } else {

            reiniciarCarrossel();

        }

    }
);