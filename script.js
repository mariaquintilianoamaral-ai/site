// ===============================
// BOTÃO VOLTAR AO TOPO
// ===============================

const botaoTopo = document.getElementById("topo");


window.addEventListener("scroll", function(){

    if(window.scrollY > 500){

        botaoTopo.style.display = "block";

    }else{

        botaoTopo.style.display = "none";

    }

});


botaoTopo.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});



// ===============================
// ROLAGEM SUAVE DOS LINKS
// ===============================

const links = document.querySelectorAll("nav a");


links.forEach(link => {


    link.addEventListener("click", function(e){


        e.preventDefault();


        const destino = document.querySelector(
            this.getAttribute("href")
        );


        destino.scrollIntoView({

            behavior:"smooth"

        });


    });


});



// ===============================
// ANIMAÇÃO AO APARECER NA TELA
// ===============================


const elementos = document.querySelectorAll(
    ".card, section h2, .sobre p"
);



const observador = new IntersectionObserver(

    (entradas)=>{


        entradas.forEach(entrada=>{


            if(entrada.isIntersecting){


                entrada.target.style.opacity="1";

                entrada.target.style.transform="translateY(0)";


            }


        });


    },

    {

        threshold:0.2

    }

);



elementos.forEach(elemento=>{


    elemento.style.opacity="0";

    elemento.style.transform="translateY(40px)";

    elemento.style.transition="0.8s";


    observador.observe(elemento);


});



// ===============================
// EFEITO NO MENU AO ROLAR
// ===============================


const header = document.querySelector("header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 80){


        header.style.background =
        "rgba(0,0,0,0.98)";


    }else{


        header.style.background =
        "rgba(0,0,0,0.90)";


    }


});



// ===============================
// CONTADOR ANIMADO DOS TÍTULOS
// ===============================


const numeros = document.querySelectorAll(".titulos h1");


function animarNumero(elemento){


    const valorFinal =
    parseInt(elemento.innerText);


    let atual = 0;


    const intervalo = setInterval(()=>{


        atual += Math.ceil(valorFinal / 40);


        if(atual >= valorFinal){


            elemento.innerText = valorFinal;


            clearInterval(intervalo);


        }else{


            elemento.innerText = atual;


        }


    },40);


}



const contadorObserver =
new IntersectionObserver((entradas)=>{


    entradas.forEach(entrada=>{


        if(entrada.isIntersecting){


            numeros.forEach(numero=>{


                animarNumero(numero);


            });


            contadorObserver.disconnect();


        }


    });


});


const areaTitulos =
document.querySelector(".titulos");


if(areaTitulos){

    contadorObserver.observe(areaTitulos);

}



// ===============================
// MENSAGEM NO CONSOLE
// ===============================


console.log(
"🔴⚫ Bem-vindo ao site da História do Flamengo!"
);

console.log(
"Uma vez Flamengo, sempre Flamengo!"
);