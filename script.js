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

///////////////////////////

const validEmail = (email) => {
    const regex = /^[^\s]+@[^\s]+\.[^\s]+$/;
    return regex.test(email);
}

function toggleEmailError() {
    document.getElementById("email-grupo").classList.add("error");
    
}

function hideEmailError() {
    document.getElementById("email-grupo").classList.remove("error");
    
}

document.getElementById("email").addEventListener("blur", () => {

    const email = document.getElementById("email").value;

    if (email.trim() === "") {
        hideEmailError();
        return;
    }

    const isValid = validEmail(email);

    if(isValid) {
    hideEmailError();
    } else {
    toggleEmailError();
    }

    validEmail(email);

});

////////////////////////////
const validTelefone = (telefone) => {
    const valor = telefone.trim();
    
    if (!/^\d+$/.test(valor)) {
        return false;
    }

    if (valor.length !== 10 && valor.length !== 11) {
        return false;
    }

    if (!/^[1-9]{2}/.test(valor)) {
        return false;
    }

    if (valor.length === 11 && valor[2] !== "9") {
        return false;
    }

    if (/^(\d)\1+$/.test(valor)) {
        return false;
    }

    return true;
};

function toggleTelefoneError() {
    document.getElementById("telefone-grupo").classList.add("error");
}

function hideTelefoneError() {
    document.getElementById("telefone-grupo").classList.remove("error");
}

document.getElementById("telefone").addEventListener("blur", () => {
    const telefone = document.getElementById("telefone").value;

    if (telefone.trim() === "") {
        hideTelefoneError();
        return;
    }

    const isValid = validTelefone(telefone);

    if (isValid) {
        hideTelefoneError();
    } else {
        toggleTelefoneError();
    }

});