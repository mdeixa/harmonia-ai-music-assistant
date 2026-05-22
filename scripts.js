const form = document.querySelector(".input-area");
const textarea = document.querySelector(".input-area textarea");
const messages = document.querySelector(".messages");
const choiceButtons = document.querySelectorAll(".choice-btn");
const menuItems = document.querySelectorAll(".menu-item")

form.addEventListener("submit", enviarMensagem);

choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const resposta = button.textContent.trim();

        adicionarMensagemUsuario(resposta);

        if(resposta.includes("Sim")){
            adicionarMensagemSync(
                "Excelente. Música eletrônica é um universo enorme. Você curte mais algo energético para pista ou algo mais atmosférico?"
            );
        } else {
            adicionarMensagemSync(
                "Sem problema. Então me conta: você prefere rock, rap, MPB, jazz, trilhas sonoras ou outro estilo?"
            );
        }
    });
});

function enviarMensagem(event){
    event.preventDefault();

    const texto = textarea.value.trim();

    if(texto === ""){
        return;
    }

    adicionarMensagemUsuario(texto);

    textarea.value = "";

    adicionarMensagemSync(
        "Interessante... me conte mais sobre seu gosto musical."
    );
}

function adicionarMensagemUsuario(texto){
    const mensagemUsuario = document.createElement("div");

    mensagemUsuario.classList.add("message", "user-message");

    mensagemUsuario.innerHTML = `
        <p>${texto}</p>
    `;

    messages.appendChild(mensagemUsuario);

    rolarParaBaixo();
}

function adicionarMensagemSync(texto){
    const loading = document.createElement("div");

    loading.classList.add("message", "sync-message", "sync-loading");

    loading.innerHTML = `
        <p>Sync está ouvindo...</p>
    `;

    messages.appendChild(loading);

    rolarParaBaixo();

    setTimeout(() => {
        loading.innerHTML = `
            <p>${texto}</p>
        `;

        loading.classList.remove("sync-loading");

        rolarParaBaixo();
    }, 900);
}

function rolarParaBaixo(){
    messages.scrollTop = messages.scrollHeight;
}
menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(button => {
            button.classList.remove("active")
        })

        item.classList.add("active")

        trocarModo(item.textContent)

    })

})
function trocarModo(modo){

    // limpa todas mensagens
    messages.innerHTML = "";

    // cria mensagem nova dependendo do modo
    let mensagem = "";

    if(modo.includes("DJ")){

        mensagem =
        "Modo DJ ativado. Vamos falar sobre mixagem, BPM e energia de pista.";

    }

    else if(modo.includes("Produtor")){

        mensagem =
        "Modo Produtor ativado. Hora de trabalhar groove, arranjo e criatividade.";

    }

    else if(modo.includes("Instrumentista")){

        mensagem =
        "Modo Instrumentista ativado. Técnica e emoção caminham juntas.";

    }

    else{

        mensagem =
        "Modo Conversa Inteligente ativado. Vamos conversar sobre música livremente.";

    }

    // cria mensagem do sync diretamente
    const respostaSync =
    document.createElement("div");

    respostaSync.classList.add(
        "message",
        "sync-message"
    );

    respostaSync.innerHTML = `
        <p>${mensagem}</p>
    `;

    messages.appendChild(respostaSync);

    rolarParaBaixo();

}