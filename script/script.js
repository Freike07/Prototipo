const servicoSelecionado = document.getElementById("selecao_servic");
const servicoDescrito = document.getElementById("type_servic");
const servicoValor = document.getElementById("value");


const btn_InclusaoServico = document.getElementById("botao_incluir");

const visorServicosIncluidos = document.getElementById("tela_de_orcamento");
const btn_remocaoServico = document.getElementById("remover_servico");
const btn_GerarPDF = document.getElementById("gerador_pdf");


btn_InclusaoServico.addEventListener("click", adicionarServico);

function adicionarServico() {
    let servico = "";
    if (servicoSelecionado.value !== "Selecione" && servicoDescrito.value !== "") {
        alert("Utilize apenas um campo de serviço");
        return;
    } else if (servicoSelecionado.value === "Selecione" && servicoDescrito.value === ""){
        alert("Informe um serviço");
        return
    } else if (servicoDescrito != ""){
        servico = servicoDescrito.value;
    } else {
        servico = servicoSelecionado.value;
    }

    let valorServico
    if (servicoValor.value !== 0 && servicoValor.value !=="") {
        valorServico = servicoValor.value
    } else {
        alert("Adicione um valor");
        return;
    }
    
    inserirServValores(servico,valorServico);    
    
}
function tabelaServicosValores(servico,valor) {
    visorServicosIncluidos
}

function inserirServValores(servico, valor) {
    orcamentos.itens.push({servico:servico,valor:valorServico});    
}




