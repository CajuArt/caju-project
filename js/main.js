const info = document.querySelector("#info")
const cpf = document.querySelector("#cpf")

cpf.addEventListener("input", (e)=>{
    let val = e.target.value

    val = val.replace(/\D/g, "")
    
    val = val.substring(0, 11)
    val = val.replace(/^(\d{3})(\d)/, '$1.$2')
    val = val.replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    val = val.replace(/\.(\d{3})(\d)/, ".$1-$2")

    e.target.value = val

})

info.addEventListener("submit", (e)=>{
    e.preventDefault()

    const dados = Object.fromEntries(
        new FormData(info).entries()
    )
    const valcpf = cpf.value

    if(valcpf && !validarCPF(valcpf)){
        cpf.value = ""
        cpf.placeholder = "CPF Inválido"
        return
    }
    const msg = `*NOVO PEDIDO*

*Nome:* ${dados.nome}
*CPF:* ${dados.cpf}
*Endereço:* ${dados.cep}`

    const msgcoded = encodeURIComponent(msg)
    const num = "554896375283"

    const url = `https://wa.me/${num}?text=${msgcoded}`

    window.open(url, "_blank")
})


