function calcular(){
   let num1 = document.getElementById("n1").value;
   let result = num1 * 0.2;
   document.getElementById("resultado").innerHTML = result;
}

function média(){
    let num1 = document.getElementById("n1").value;
    let num2 = document.getElementById("n2").value;
    let result = (num1 * 0.3) + (num2 * 0.7);
    document.getElementById("resultado").innerHTML = result;

    if (num1 > 10 || num2 > 10) {
        alert("Nota inválida! Digite uma nota entre 0 e 10.");
    }
}

function média_gasolina(){
    let num1 = document.getElementById("distance").value;
    let num2 = document.getElementById("gasoline").value;
    let result = num1 / num2;
    document.getElementById("resultado").innerHTML = result + " km/l";
}

function salarios_descontos(){
    let num1 = document.getElementById("n1").value;
    let num2 = document.getElementById("n2").value;
    let liquido = (num1 * 40) + (3 * num1 * 22);
    document.getElementById("liquido").innerHTML = liquido;
    let descontos = num2 * 1.50;
    document.getElementById("desconto").innerHTML = descontos;
    let salario = liquido - descontos;
    document.getElementById("salary").innerHTML = salario;
}

function produtos_descontos(){
    let num1 = document.getElementById("n1").value;
    let num2 = document.getElementById("n2").value;
    let formaPagamento = document.querySelector('input[name="pagamento"]:checked').value;
    let total = num1 * num2;
    let descontoPercentual = 0;
    let total_final = 0;

    if (total >= 1000) {
        descontoPercentual = 0.1;
        total_final  = total * (1 - descontoPercentual);
    }

    if (formaPagamento === "pix") {
        descontoPercentual = 0.1;
        total_final  = total_final * (1 - descontoPercentual);
    }

    else if (formaPagamento === "debito") {
        descontoPercentual = 0.05;
        total_final  = total * (1 - descontoPercentual);

    }

    else {
       descontoPercentual = 0;
       total_final  = total;

    }


    document.getElementById("valorFinal").innerHTML = total_final;
    document.getElementById("valorDesconto").innerHTML = descontoPercentual = (descontoPercentual * 100) + "%";
    document.getElementById("formaPagamentoFinal").innerHTML = formaPagamento;
}

function calcularIdade() {
    const anoNascimento = parseInt(document.getElementById("anoNascimento").value);
    
    const dataAtual = new Date();
    const anoAtual = dataAtual.getFullYear();

    const idadeAnos = anoAtual - anoNascimento;
    const idadeMeses = idadeAnos * 12;
    const idadeSemanas = idadeAnos * 52.143;
    const idadeDias = idadeAnos * 365;
    const idadeHoras = idadeDias * 24;
    const idadeMinutos = idadeHoras * 60;
    const idadeEm2050 = 2050 - anoNascimento;

    console.clear();
    console.log("--- Resultados do Cálculo de Idade ---");
    console.log(`Você tem aproximadamente: ${idadeAnos} anos.`);
    console.log(`Você tem aproximadamente: ${idadeMeses.toLocaleString('pt-BR')} meses.`);
    console.log(`Você tem aproximadamente: ${idadeSemanas.toLocaleString('pt-BR')} semanas.`);
    console.log(`Você tem aproximadamente: ${idadeDias.toLocaleString('pt-BR')} dias.`);
    console.log(`Você tem aproximadamente: ${idadeHoras.toLocaleString('pt-BR')} horas.`);
    console.log(`Você tem aproximadamente: ${idadeMinutos.toLocaleString('pt-BR')} minutos.`);
    console.log("-----------------------------------------");
    console.log(`Em 2050, você terá: ${idadeEm2050} anos.`);
    console.log("-----------------------------------------");
}