
const info = document.querySelector("#info")
const cpm = document.querySelector(".cupom")
const preco = document.querySelector(".preco")

const precoOriginal = 98;

const descontos = {
    FLORZINHA: 20,
    VITYEVOLT: 20,
    CAMILAG:20,
    DALMATASCLUBE: 20
};

// Aplicação do desconto
cpm.addEventListener("input", () => {
    const cupom = cpm.value.trim().toUpperCase();

    if (cupom in descontos) {
        const porcentagem = descontos[cupom];
        const valor = precoOriginal * (1 - porcentagem / 100);

        preco.textContent = valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    } else {
        preco.textContent = precoOriginal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }
});

// Preenchimento automático pelo link
const parametros = new URLSearchParams(window.location.search);
const cupomURL = parametros.get("cupom");

if (cupomURL) {
    cpm.value = cupomURL;
    cpm.dispatchEvent(new Event("input"));
}

// Envio do pedido
info.addEventListener("submit", (e)=>{
    e.preventDefault()

    const dados = Object.fromEntries(
        new FormData(info).entries()
    )

    const msg = `*NOVO PEDIDO*

*Nome:* ${dados.nome}
*Endereço:* ${dados.cep}
*Indicação de:* ${dados.cupom}
*Valor final:* ${preco.textContent}`

    const msgcoded = encodeURIComponent(msg)
    const num = "554896375283"

    const url = `https://wa.me/${num}?text=${msgcoded}`

    window.open(url, "_blank")
})
