// Tomas Lima Unipessoal Lda
// script.js

document.addEventListener("DOMContentLoaded", function () {

    // Animação de entrada dos cartões

    const cards = document.querySelectorAll(".card, .contact-box");

    const observer = new IntersectionObserver(function(entries){

        entries.forEach(function(entry){

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {
        threshold: 0.15
    });

    cards.forEach(function(card){

        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
        card.style.transition = "all 0.8s ease";

        observer.observe(card);

    });

    // Botão voltar ao topo

    const botaoTopo = document.createElement("button");

    botaoTopo.innerHTML = "↑";

    botaoTopo.style.position = "fixed";
    botaoTopo.style.bottom = "90px";
    botaoTopo.style.right = "25px";
    botaoTopo.style.width = "50px";
    botaoTopo.style.height = "50px";
    botaoTopo.style.border = "none";
    botaoTopo.style.borderRadius = "50%";
    botaoTopo.style.background = "#071529";
    botaoTopo.style.color = "#ffffff";
    botaoTopo.style.cursor = "pointer";
    botaoTopo.style.fontSize = "22px";
    botaoTopo.style.display = "none";
    botaoTopo.style.zIndex = "1000";
    botaoTopo.style.boxShadow = "0 3px 10px rgba(0,0,0,0.3)";

    document.body.appendChild(botaoTopo);

    window.addEventListener("scroll", function(){

        if(window.scrollY > 300){

            botaoTopo.style.display = "block";

        } else {

            botaoTopo.style.display = "none";

        }

    });

    botaoTopo.addEventListener("click", function(){

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

    // Mensagem simples nos formulários

    emailjs.init("ccgHoyD7h7Kb6XUbA");

const formulario = document.getElementById("form-candidatura");

if (formulario) {

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        emailjs.sendForm(
            "service_kiks9w4",
            "template_rml2e0k",
            this
        )
        .then(function () {

            alert("Candidatura enviada com sucesso!");

            formulario.reset();

        })
        .catch(function (error) {

            alert("Erro ao enviar candidatura.");

            console.error(error);

        });

    });

}

 // Formulário de Contacto

const formularioContacto = document.getElementById("form-contacto");

if (formularioContacto) {

    formularioContacto.addEventListener("submit", function (e) {

        e.preventDefault();

        emailjs.sendForm(
            "service_kiks9w4",
            "template_x02c5di",
            this
        )
        .then(function () {

            alert("Mensagem enviada com sucesso!");

            formularioContacto.reset();

        })
        .catch(function (error) {

            alert("Erro ao enviar a mensagem.");

            console.error(error);

        });

    });

}  

 // Destaque do menu ativo

    const links = document.querySelectorAll(".menu a");

    links.forEach(function(link){

        if(
            window.location.href.includes(
                link.getAttribute("href")
            )
        ){

            link.style.color = "#00a9ff";

        }

    });

});

// Efeito suave no header

window.addEventListener("scroll", function(){

    const header = document.querySelector("header");

    if(!header){
        return;
    }

    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 3px 15px rgba(0,0,0,0.25)";

    } else {

        header.style.boxShadow = "none";

    }

});