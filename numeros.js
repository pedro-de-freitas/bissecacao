const funcao = (x) => {
    return x ** 2 + x - 2;
};

let aInicial = -3;
let bInicial = 0;

let a = aInicial;
let b = bInicial;

let iteracao = 0;

const stepTitle = document.querySelector("#stepTitle");
const calculation = document.querySelector("#calculation");

const valueA = document.querySelector("#valueA");
const valueB = document.querySelector("#valueB");
const valueX = document.querySelector("#valueX");
const valueFX = document.querySelector("#valueFX");

const result = document.querySelector("#result");

const tableBody = document.querySelector("#tableBody");

const nextButton = document.querySelector("#nextButton");
const resetButton = document.querySelector("#resetButton");


function formatar(numero) {
    return Number(numero.toFixed(6));

}


function proximoPasso() {

    iteracao++;

    const fa = funcao(a);
    const fb = funcao(b);

    const x = (a + b) / 2;

    const fx = funcao(x);

    stepTitle.textContent = `Passo ${iteracao}`;

    valueA.textContent = formatar(a);
    valueB.textContent = formatar(b);
    valueX.textContent = formatar(x);
    valueFX.textContent = formatar(fx);

    calculation.innerHTML = `
        <strong>1. Encontrar o ponto médio:</strong><br>

        x = (a + b) / 2<br>

        x = (${formatar(a)} + ${formatar(b)}) / 2<br>

        x = <strong>${formatar(x)}</strong>

        <br><br>

        <strong>2. Calcular f(x):</strong><br>

        f(${formatar(x)}) =
        (${formatar(x)})² +
        (${formatar(x)}) - 2

        <br>

        f(${formatar(x)}) =
        <strong>${formatar(fx)}</strong>
    `;

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${iteracao}</td>
        <td>${formatar(a)}</td>
        <td>${formatar(b)}</td>
        <td>${formatar(x)}</td>
        <td>${formatar(fa)}</td>
        <td>${formatar(fb)}</td>
        <td>${formatar(fx)}</td>
    `;

    tableBody.appendChild(linha);

    if (Math.abs(fx) < 0.0001) {

        result.innerHTML = `
            <strong>Raiz encontrada!</strong><br>
            x ≈ ${formatar(x)}
        `;

        nextButton.disabled = true;

        return;
    }

    if (fa * fx < 0) {

        result.innerHTML = `
            f(a) × f(x) < 0<br>
            A raiz está entre
            <strong>${formatar(a)}</strong>
            e
            <strong>${formatar(x)}</strong>.
        `;

        b = x;

    } else {

        result.innerHTML = `
            f(a) × f(x) > 0<br>
            A raiz está entre
            <strong>${formatar(x)}</strong>
            e
            <strong>${formatar(b)}</strong>.
        `;

        a = x;
    }

}


function reiniciar() {

    a = aInicial;
    b = bInicial;

    iteracao = 0;

    valueA.textContent = "-";
    valueB.textContent = "-";
    valueX.textContent = "-";
    valueFX.textContent = "-";

    stepTitle.textContent = "Passo 0";

    calculation.textContent =
        'Clique em "Próximo passo" para começar.';

    result.textContent = "Aguardando...";

    tableBody.innerHTML = "";

    nextButton.disabled = false;

}


nextButton.addEventListener("click", proximoPasso);

resetButton.addEventListener("click", reiniciar);