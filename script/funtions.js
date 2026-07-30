// ---------------Funções do sistemas--------------------//


//Adiciona serviço ao clica no botao "incluir"
function adicionarServico() {
    
    let servico = "";
    let valorServico
    servico = verificaServiço(servico);
    valorServico = verificaValor(valorServico);
    
    
    inserirServValores(servico,valorServico);    
    console.log(orcamentos.itens);
    
    
}

// Remocão de Serviços incluidos ao clicar no botao "Apaga Serviço"
function removeServic() {
    orcamentos.itens.pop();
    atualizaTabela()
}


// Verifica e o Serviço e Apagar se tiver error ele interrompe
function verificaServiço(servico) {
    if (servicoSelecionado.value !== "Selecione" && servicoDescrito.value !== "") {
        alert("Utilize apenas um campo de serviço");
        return;
    } else if (servicoSelecionado.value === "Selecione" && servicoDescrito.value === ""){
        alert("Informe um serviço");
        return
    } else if (servicoDescrito.value != ""){
       return servico = servicoDescrito.value;
    } else {
        return servico = servicoSelecionado.value;
    }
}

// Verifica e o valor se tiver error ele interrompe
function verificaValor(valor) {
    if (servicoValor.value !== 0 && servicoValor.value !=="") {
        return valor = servicoValor.value
    } else {
        alert("Adicione um valor");
        return;
    }
}

// verifica se houve inclusão de dados se SIM ele inclui no objeto, na table e limpa o Formulario  
function inserirServValores(servicoincl, valorincl) {
    if (!servicoincl && !valorincl) {
        return
    } else {
        orcamentos.itens.push({servico: servicoincl,valor:valorincl}); 
        atualizaTabela();
        limparFormulario()
    }
    
   
}


function atualizaTabela() {
    tbody.innerHTML= "";
  
        for (let itens of orcamentos.itens) {
            const gerarTr = document.createElement("tr");
            const tdSevico = document.createElement("td");
            const tdValor = document.createElement("td");
    
            tdSevico.innerText = itens.servico;
            tdValor.innerText = itens.valor;
    
            gerarTr.appendChild(tdSevico);
            gerarTr.appendChild(tdValor);
    
            tbody.appendChild(gerarTr);
        }    
    somatotalValores()
    

}
function somatotalValores() {
    const pValor = document.getElementById("valor-real");
    var valorTotal = 0;
    
    for (let itens of orcamentos.itens) {
        valorTotal += Number(itens.valor);
        
    }

    pValor.innerHTML = "R$ " + valorTotal + ",00";
    
}

function limparFormulario(){

    servicoSelecionado.value = "Selecione";
    servicoDescrito.value = "";
    servicoValor.value = "";

}

