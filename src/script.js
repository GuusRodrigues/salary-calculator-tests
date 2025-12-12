function calcularINSS(salario) {
    const faixa1 = 1412.00;
    const faixa2 = 2666.68;
    const faixa3 = 4000.03;
    const teto   = 7786.02;

    if (salario <= faixa1) {
        return salario * 0.075;
    }

    if (salario <= faixa2) {
        return (faixa1 * 0.075) +
               ((salario - faixa1) * 0.09);
    }

    if (salario <= faixa3) {
        return (faixa1 * 0.075) +
               ((faixa2 - faixa1) * 0.09) +
               ((salario - faixa2) * 0.12);
    }

    if (salario <= teto) {
        return (faixa1 * 0.075) +
               ((faixa2 - faixa1) * 0.09) +
               ((faixa3 - faixa2) * 0.12) +
               ((salario - faixa3) * 0.14);
    }

    // teto
    return 908.85;
}

function calcularIRRF(base) {
    if (base <= 2259.20) return 0;
    if (base <= 2826.65) return base * 0.075 - 169.44;
    if (base <= 3751.05) return base * 0.15 - 381.44;
    if (base <= 4664.68) return base * 0.225 - 662.77;
    return base * 0.275 - 896.00;
}

function calcularSalario() {
    const bruto = parseFloat(document.getElementById("salarioBruto").value);
    const erro = document.getElementById("erro");
    const resultado = document.getElementById("resultado");

    erro.textContent = "";
    resultado.textContent = "";

    if (isNaN(bruto) || bruto <= 0) {
        erro.textContent = "Insira um valor numérico válido.";
        return;
    }

    const inss = calcularINSS(bruto);
    const irrf = calcularIRRF(bruto - inss);
    const liquido = bruto - inss - irrf;

    resultado.innerHTML = `
        INSS: R$ ${inss.toFixed(2)}<br>
        IRRF: R$ ${irrf.toFixed(2)}<br>
        Salário Líquido: R$ ${liquido.toFixed(2)}
    `;
}
