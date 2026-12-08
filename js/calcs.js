
function validarCPF(cpf) {

    // Remove pontos, traços e outros caracteres
    cpf = cpf.replace(/\D/g, "");

    // Verifica quantidade de dígitos
    if (cpf.length !== 11) return false;

    // Rejeita sequências repetidas (000..., 111...)
    if (/^(\d)\1{10}$/.test(cpf)) return false;

    // Calcula o primeiro dígito verificador
    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(cpf[i]) * (10 - i);
    }

    let resto = (soma * 10) % 11;
    let digito1 = resto === 10 ? 0 : resto;

    if (digito1 !== Number(cpf[9])) {
        return false;
    }

    // Calcula o segundo dígito verificador
    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;
    let digito2 = resto === 10 ? 0 : resto;

    if (digito2 !== Number(cpf[10])) {
        return false;
    }

    return true;
}

