// ------------ Inputs Elements ----------------- //
const nameCliente = document.getElementById("name_cliente");//Elemento Input text| Nome do Cliente 
const dataOrcamento = document.getElementById("date_Orçamento");//Elemento Input date| Data que orçameto foi feito
const servicoSelecionado = document.getElementById("selecao_servic");//Elemento Input select| Seviço selecionado cadastrado
const servicoDescrito = document.getElementById("type_servic");//Elemento Input text| Serviço não cadastrado, foi descrito 
const servicoValor = document.getElementById("value");//Elemento Input number| Valor do Serviço 

// ---------------- Botoes --------------------- //

const btn_InclusaoServico = document.getElementById("botao_incluir"); 
const btn_remocaoServico = document.getElementById("remover_servico");
const btn_GerarPDF = document.getElementById("gerador_pdf");

// ---------------- Visor de Serviços Incluidos --------------- //

const visorServicosIncluidos = document.getElementById("tela_de_orcamento");


//---------------------- Eventos -------------------//
btn_InclusaoServico.addEventListener("click", adicionarServico);

function adicionarServico() {
    let servico = "";
    let valorServico
    servico = verificaServiço(servico);
    valorServico = verificaValor(valorServico);
    
    
    inserirServValores(servico,valorServico);    
    onsole.log(orcamentos.itens);
}

function tabelaServicosValores(servico,valor) {
    visorServicosIncluidos
}






