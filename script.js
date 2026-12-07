const form = document.getElementById("formulario-registro");
const validcpf = (cpf) => {

    cpf = cpf.replace(/[^\d]+/g, '');

    if (cpf.length !== 11){
        toggleCpfError();
        return false;
    }

    if (/^(\d)\1{10}$/.test(cpf)) {
    toggleCpfError();
    return false;
    }



    const proximoDigito = (cpfIncompleto) => {
        let somatorio = 0

        for (let i = 0; i < cpfIncompleto.length; i++) {
            let digitoAtual = cpfIncompleto.charAt(i);
           let constant = (cpfIncompleto.length + 1) - i;
            somatorio += digitoAtual * constant;
        }
        const resto = somatorio % 11;

        return  resto < 2 ? "0" : (11 - resto).toString()
    }


    let primeiroDigito = proximoDigito(cpf.substring(0, 9));
    let segundoDigito = proximoDigito(cpf.substring(0, 9) + primeiroDigito);

    let cpfCorreto = cpf.substring(0, 9) + primeiroDigito + segundoDigito;

    if (cpf !== cpfCorreto) {
    toggleCpfError();
    return false;
    }

    hideCpfError();
    return true;
}

function toggleCpfError() {
    document.getElementById("cpf-grupo").classList.add("error");
    
}

function hideCpfError() {
    document.getElementById("cpf-grupo").classList.remove("error");
    
}

document.getElementById("cpf").addEventListener("blur", () => {

    const cpf = document.getElementById("cpf").value;

    if (cpf.trim() === "") {
        hideCpfError();
        return;
    }

    validcpf(cpf);

});