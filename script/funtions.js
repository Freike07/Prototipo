// Funções do sistemas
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

function verificaValor(valor) {
    if (servicoValor.value !== 0 && servicoValor.value !=="") {
        return valor = servicoValor.value
    } else {
        alert("Adicione um valor");
        return;
    }
}

function inserirServValores(servicoincl, valorincl) {
    orcamentos.itens.push({servico: servicoincl,valor:valorincl}); 
    
   
}


function atualizaTabela(servico,valor) {
    
for (let itens of orcamentos.itens) {
    const gerarTr = document.createElement("tr");
    const tdSevico = document.createElement("td");
    const tdValor = document.createElement("td");

}

}



