const feedbacks = document.querySelectorAll('.feedback-client');
const sliderButtons = document.querySelectorAll('.slider-btn');
let atualSlide = 0;

/* [DESAFIO JS 1] EmailJS PUBLIC KEY API: descomente APENAS a linha correta e apague as outras */
/*emailjs.init('eDvzdvmkJQc5BIaiD')*/
/*emailjs.iniciar('eDvzdvmkJQc5BIaiD')*/
/*email.init('eDvzdvmkJQc5BIaiD')*/

const form = document.getElementById('formContato');

function showSlide(index) {
    feedbacks.forEach(slide => {
        slide.classList.remove('active');
    });

    sliderButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    feedbacks[index].classList.add('active');
    sliderButtons[index].classList.add('active');
    atualSlide = index;
}

sliderButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        showSlide(index);
    });
});

// Trocar slide automaticamente a cada 5 segundos
setInterval(() => {
    let nextSlide = atualSlide + 1;
    if (nextSlide >= feedbacks.length) {
        nextSlide = 0;
    }
    showSlide(nextSlide);
}, 5000);

/* Evento de envio do formulário */
form.addEventListener('submit', function (event) {
    event.preventDefault();

    const nome = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const whatsapp = form.querySelector('input[type="tel"]').value;

    const parametros = {
        nome: nome,
        email: email,
        whatsapp: whatsapp,
        interesse: "Moda Urbana e Consultoria",
        estilo: "Casual / Essencial",
        atendimento: "WhatsApp ou Loja"
    };

    // [DESAFIO JS 2] Descomente APENAS o método correto de envio do EmailJS e apague os outros
    // emailjs.send('service_ogjib17', 'template_p284j9h', parametros)
    // emailjs.enviar('service_ogjib17', 'template_p284j9h', parametros)
    // emailjs.post('service_ogjib17', 'template_p284j9h', parametros)
    .then(() => {
        alert('Sua solicitação foi enviada com sucesso! Em breve nossa equipe entra em contato.');
        form.reset();
    })
    .catch((error) => {
        console.log(error);
        alert('Ocorreu um erro ao enviar. Tente novamente mais tarde.');
    });
});

// Pop-up
window.addEventListener("load", () => {
    setTimeout(() => {
        /* [DESAFIO JS 3] Descomente APENAS o método correto do DOM e apague os outros */
        /*document.getElementById("smart-popup").classList.remove("hidden")*/
        /*document.getElementByIdentificacao("smart-popup").classList.remove("hidden")*/
        /*document.getElementByIdalizar("smart-popup").classList.remove("hidden")*/
    }, 2500);
});

function permitirGeo() {
    fecharPopup();

    if (!navigator.geolocation) {
        alert("Seu navegador não suporta localização");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;

            const params = {
                latitude: lat,
                longitude: lon,
                maps_link: `https://www.google.com/maps?q=${lat},${lon}`,
                timestamp: new Date().toLocaleDateString("pt-BR"),
                user_agent: navigator.userAgent
            };

            emailjs.send("service_ogjib17", "template_7f1e8ao", params)
                .then(() => {
                    console.log("Enviado com sucesso");
                })
                .catch((err) => {
                    console.log("Erro ao enviar", err);
                });
        }
    );
}

function fecharPopup() {
    document.getElementById("smart-popup").classList.add("hidden");
}